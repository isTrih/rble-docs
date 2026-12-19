# 用 WASM 插件自动发放奖励

需要账号服务数据库版本 15 或更新版本。先在测试社区安装欢迎插件。它给新注册的普通成员增加经验，并用自己的存储记录欢迎人数。

## 第一次安装

1. 在 Rble 核心仓库进入 `sdk/wasm`，用下方命令编译。产物在 `target/wasm32-unknown-unknown/release/examples/`。
2. 以具备插件管理、查看成员和管理成员权限的账号打开「插件」，选「安装插件」，选择 `welcome.wasm`，对照可信构建的 SHA-256。
3. 填写名称和版本 `1.0.0`，订阅「成员注册」，勾选「修改等级和经验」「读写插件存储」。配置填 `{"xp":10}`。无需频道或消息权限。
4. 保存并启用。用新的普通账号注册，确认经验增加 10 点。刷新插件详情可查看调用次数、耗时、Fuel 和最近的错误。

```sh
rustup target add wasm32-unknown-unknown
cargo build --locked --target wasm32-unknown-unknown --release --examples
```

上述授权对应清单的 `scope` 字段。

```json
{
  "events": ["account.registered"],
  "capabilities": ["profile", "key_value"]
}
```

另一个示例 `moderation.wasm` 需要一个允许文字的测试频道、审核消息权限、`read_text` 和 `before_message_send` 钩子。配置 `{"blocked":"stop!"}` 后，试发普通消息和带测试字串的消息。先确认可用再扩大范围。

## 替换或停用

用 `GET /api/v1/admin/extensions` 获取可授权频道和事件。安装使用 `POST /api/v1/admin/plugins`，请求包含名称、初始修订号 0、Base64 模块和清单。清单包含 ABI、语义版本、SHA-256、授权及可选钩子、配置、角色和装扮 ID。配置是最多 4 KiB 的公开管理数据，禁止放入密钥。

读取 `GET /api/v1/admin/plugins` 查看修订号和状态。用 `PUT /api/v1/admin/plugins/{id}` 提交当前修订号和完整清单。只改配置时省略模块。新模块通过验证和预热后才切换。冲突时重新读取，核对差异后再操作。

`POST /api/v1/admin/plugins/{id}/{action}` 支持 `disable`、`enable`、`reload`、`uninstall`，均需传当前修订号。热重载和同授权替换保留消费进度。重新启用或授权变更从最新位置开始。卸载删除模块和插件 KV，已发奖励与历史消息保留。最新版有问题时先停用，再用已验证模块替换。

## Rust SDK 与 ABI 1

在 `sdk/wasm/src/lib.rs` 中，`export!(handle)` 生成两个入口。模块导出 `memory`，`rble_alloc(i32) -> i32` 分配输入空间，`rble_handle(i32, i32) -> i64` 接收偏移和字节长度。返回值高 32 位表示结果偏移，低 32 位表示长度，0 为空响应。唯一可选导入 `rble_v1.emit(i32, i32)` 提交一条操作。

输入为 UTF-8 JSON，含 `abi`、`hook`、`config` 和按需提供的 `data`、`context`。每次使用独立实例，`init` 仅验证配置。同步钩子不得提交操作。

| 钩子 | 可见范围及返回值 |
|---|---|
| `check_custom_permission` | 成员、频道实例、操作。返回 `{"allow":true}` 或明确拒绝 |
| `before_message_send` | 指定频道中的发送、编辑和建帖内容，含通知卡片。返回允许或拒绝 |
| `resolve_client_config` | 目标成员 ID 和当前设置。仅返回合法的 `settings` 补丁或空响应 |
| `event` | 已提交的[领域事件](doc:events)。可用 `emit` 排队提交操作，返回空响应 |

审核只能收紧既有权限。私聊与受原生 ACL 保护的频道不会交给插件。配置钩子失败时继续使用有效设置。审核失败时拒绝相应操作，管理员可停用故障规则。

## 宿主能力和限制

只向获授权的模块提供 `context.profile`、`context.metadata` 和 `context.kv`。命令 `reward` 增加经验或设置等级，`metadata` 只写本插件的成员字段，`kv` 支持最多 16 KiB 的独立存储。`role`、`cosmetic` 只操作清单中的普通角色和装扮，只能回收自己的发放。`send` 的 `post` 与[机器人发信](doc:bots)格式相同。成员目标由事件确定，不能传任意用户 ID。

模块上限 1 MiB，代码段上限 256 KiB，最多 2048 个函数。Wasmtime 禁用 WASI、网络、文件、线程和启动段。每次最多 8 MiB 线性内存和 200 万 Fuel，预热、同步、异步执行分别限 75、20、50 毫秒。输入最多 96 KiB，响应与最多 12 条操作共用 32 KiB。每个模块串行执行，全服务最多同时运行两个实例。语音转发进程不执行插件。

同一修订在 60 秒内出现 3 次错误会熔断。最近 16 条错误只保留固定错误码等诊断信息。修正后重载。异步执行时，操作和游标同事务提交，任一失败整体回滚。需要外部网络时使用[机器人](doc:bots)。
