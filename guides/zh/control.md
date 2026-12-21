# TLS 控制协议

语音端口 `64738/TCP` 传输 Mumble 1.5 控制帧。托管模式由[账号服务](doc:api)签发语音票据，语音进程通过私有 Unix 套接字验证它。客户端只访问公开的 TLS 服务。

## 取得一次性入场票据

登录后向 `POST /api/v1/voice/tickets` 提交服务器编号 `server`，默认值为 1。加入指定语音频道时，从频道列表读取该频道的 `instance`。以下示例使用虚构的实例标识。

```json
{ "server": 1, "instance": "0123456789abcdef0123456789abcdef" }
```

票据有效期为 30 秒，绑定登录会话和语音服。先核验证书和主机名，再把用户名与票据写入 `Authenticate` 的用户名和密码字段。重连时重新申请。使票据远离磁盘、URL 和错误报告。

若另一台设备正在通话，指定频道时会收到 `409 voice_in_use`。先请用户确认接手，再对同一目标发送带 `takeover=true` 的新请求。不要把接手作为默认重连策略。入场失败时保留原通话。旧客户端可省略 `instance` 使用默认入口。

## 握手与成帧

先读 2 字节消息类型与 4 字节载荷长度，均为网络字节序。载荷按 `src/Mumble.proto` 解码。Rust 客户端单帧上限 1 MiB，类型 1 的媒体隧道限 1024 字节，初始同步总量上限 8 MiB。

1. 收到兼容的 `Version` 后回复版本，发送启用 Opus 的 `Authenticate`。
2. 处理 `CryptSetup`、`ChannelState`、`UserState` 等增量状态。
3. 在 `ServerSync` 确认本次 session 后检查根频道和密钥状态，再启动 [UDP 探测](doc:voice)。

## 切换与撤销

用 `UserState.channel_id` 请求切换。以服务端回执更新当前频道，等待期间停止旧音频。保留独立的闭麦和扬声器偏好。处理拒绝和移除时清空待播放语音及旧频道视图。语音断开后重新读取[频道状态](doc:messages)，避免跨房显示消息。

## 管理员移动通话成员

具有 `USERS_MANAGE` 且能管理目标成员的管理员可调用 `GET /api/v1/admin/users/{id}/voice-move`。显示当前频道和候选目的地。用户确认后，向 `PUT /api/v1/admin/users/{id}/voice-move` 提交本次响应的 `visit` 和选定目的地的 `instance`。内置 Owner 不能被移动。

服务端核对当前连接、原频道和双方的目标准入权限，等待语音内核回执。原会话、闭麦和关闭扬声器状态保持不变。成员已经换房、掉线、移动被拒绝或等待超时时，先刷新在场状态，再让管理员决定是否重新操作。不要自动重试旧请求。
