# WebSocket 与领域事件

`/api/v1/ws` 向登录成员发送变更通知。读写业务数据仍走 [REST](doc:api)。事件流只承担刷新和断线恢复，语音媒体始终使用独立传输。

## 鉴权和保活

原生客户端用 Bearer 头升级 WSS。浏览器调用 `POST /api/v1/ws/tickets` 时必须携带允许的 HTTPS Origin 和登录凭据。在 20 秒内按顺序提供 `rble.v1` 与 `rble.ticket.<ticket>` 两个子协议，服务端仅协商前者。票据限同一来源且单次有效。不要把凭据放进 URL，也不要混用两种升级方式。

每账号最多 16 条连接。服务端每 2 秒复核会话，每 25 秒发 Ping，检查时若超过 65 秒未收到 Ping 或 Pong 则结束。只回应标准心跳。4001 表示需要重新验证身份，1013 时退避重连。

## 游标与订阅

未提供游标时从最新位置开始。先等 `ready`，读取初始快照，再应用后续通知。按 `event_id` 去重。处理成功后保存 `cursor`，重连时作为同名查询参数。单批最多 64 条，可见游标允许有间隔。`invalid_cursor` 时重新订阅并重读快照。

接收本人定向通知、`directory.changed` 和当前有权限的混合频道事件。收到 `message.sent`、`message.edited` 或 `message.withdrawn` 时按[频道修订号](doc:messages)拉取。换频道必须重建快照。

当前语音会话可在混合或纯语音频道接收 `appearance.changed`。通知中 `aggregate_id` 为成员 ID，`aggregate_revision` 为资料版本，`payload` 为空对象。客户端合并短时间内的通知，通过 `POST /api/v1/members/cards` 分批刷新，每批最多 100 人。切换频道或恢复连接时重新获取当前成员卡。纯语音频道不接收文字事件。断线回放也按当前会话和权限过滤。

## 客户端配置

收到 `config.changed` 后，用当前设备的凭据重新请求[外观快照](doc:config-cloud)，带上原有 ETag。通知只含修订信息和空的 `payload`，不含规则、设备 ID 或分组。素材下架会让同一版配置的校验值改变。收到相同版本号时仍要核查 ETag。登录、重连、等级或角色变化和到达 `next_change` 时也要刷新。

## 事务边界

写事务同时记录审计和 outbox。事件包括 `schema_version`、`type`、`occurred_at`、`aggregate_type`、`aggregate_id`、`aggregate_revision` 和最小化的 `payload`。内部审计上下文不直接发给成员。[WASM](doc:wasm) 和 [Bot](doc:bots) 各自使用独立授权和消费位置。

## 扩展事件版本 1

管理员可从 `GET /api/v1/admin/extensions` 获取当前可订阅的事件和频道实例。事件名称从下表选择，默认不含正文。账号事件只公开成员标识，不提供凭据、地址、设备标识和管理审计内容。

| 类别 | 事件 |
|---|---|
| 注册和等级 | `account.registered`、`profile.level_changed` |
| 装扮 | `cosmetics.granted`、`cosmetics.revoked`、`cosmetics.expired`、`cosmetics.equipped` |
| 语音 | `voice.joined`、`voice.channel_changed`、`voice.left`、`voice.duration_recorded` |
| 消息 | `message.sent`、`message.replied`、`message.edited`、`message.withdrawn`、`message.pinned`、`message.unpinned` |
| 话题与文件 | `topic.created`、`topic.updated`、`file.added`、`file.removed` |
| 配置 | `config.changed`，`release.changed` 用于分发版本变更 |

频道事件的 `payload` 含 `channel`、`instance` 及可用时的 `member`。通话时长事件按单个频道停留区间提供 `seconds`。频道号复用不能继承旧授权。私聊、已归档和受原生 ACL 保护的频道不提供扩展事件。授权 `read_text` 后，消息正文只在当前仍可见时读取。已撤回和隐藏的内容不会随重放恢复。扩展执行产生的事件不再投递给其他扩展。
