# 接入外部机器人

需要账号服务数据库版本 15 或更新版本。外部机器人可以在获授权的频道推送战绩、发送通知卡片或处理命令。机器人使用自己的身份，不能登录成员客户端、加入语音、进入私聊或读取连接地址。

## 试用 Ping 机器人

1. 在「机器人」中新建一个授权，选择一个公开混合频道。订阅 `message.sent`，勾选 `read_text` 和 `send_messages`。测试时将有效期设为 1 天。
2. 复制一次性令牌到凭据管理器。让启动器向进程注入 `RBLE_BOT_TOKEN` 和 `RBLE_ORIGIN`。后者是账号服务的 HTTPS 来源，包含实际端口。用 `RBLE_BOT_STATE` 指定私有目录内的 SQLite 文件。
3. 在核心仓库根目录运行 `bun --no-env-file sdk/bot/ping.ts`，等到 Ready 后在该频道发 `!ping`，应收到 Pong。若另有 `send_cards`，回复会带通知卡片。
4. 测试完成后撤销授权。需要换密钥时用「轮换令牌」，用新凭据重启机器人。旧连接会断开。

只在需要处理正文时授予读取权限。纯推送只需要频道和发信能力。禁止在命令行、URL、公开配置、截图或日志中保存令牌。服务端只保存摘要，有效期 1 至 365 天。

## REST 和 WebSocket

所有请求在 HTTPS 或 WSS 上使用标准 Bearer 请求头。禁止用查询参数或子协议传令牌。只有成员凭据可以访问管理接口。

| 操作 | 接口 |
|---|---|
| 确认授权和当前游标 | `GET /api/v1/bot/me` |
| 补读历史 | `GET /api/v1/bot/events`，可加 `cursor` |
| 订阅实时事件 | `GET /api/v1/bot/ws`，升级为 WSS，支持 `cursor` |
| 发信 | `POST /api/v1/bot/messages` |
| 查看和创建 | `GET /api/v1/admin/bots`、`POST /api/v1/admin/bots` |
| 轮换或撤销 | `POST /api/v1/admin/bots/{id}/rotate`、`DELETE /api/v1/admin/bots/{id}` |

第一次调用事件 REST 接口从授权起点开始，单页最多 32 个事件。处理整页后保存响应的 `cursor`，即使 `items` 为空。只要 `more` 为真就继续请求。用最后一个游标升级 WSS，等到 `ready` 再按顺序处理[事件](doc:events)。不传游标的 WSS 只接收新事件。以 `event_id` 去重，处理成功后再保存进度。重放会再次核验当前权限。

每个机器人最多两条并发连接，每分钟 120 次接口调用。遇到 429 或 1013 时退避重连，401 或 4001 时停止并检查授权。令牌轮换会开启新的授权周期。

## 发送一条通知

用授权列表中的真实频道 ID 和实例替换示例值。首次发送生成新 `nonce`，同一条消息重试时复用。话题内回复再指定顶层 `topic`。通知卡片还需 `send_cards`。

```json
{
  "channel": 0,
  "instance": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "message": {
    "nonce": "match-notice-001",
    "body": {
      "text": "Pong",
      "card": { "title": "Pong", "icon": "🏓", "fields": [] }
    }
  }
}
```

接口不接受二进制、附件、结构化提及或可执行交互回调。消息也会经过[频道审核插件](doc:wasm)。机器人和插件的发信不会再次触发扩展事件。
