# 开发入口

Rble 保留 1.5 服务端和协议文件，自研客户端通过共享 Rust 内核接入。第一次调通时，先把登录、入房和双向 Opus 作为最小闭环。

## 代码地图

| 目录 | 责任 |
|---|---|
| `accounts` | HTTPS、会话、权限、消息、审计和私有认证套接字 |
| `src/murmur` | TLS 控制、频道 ACL、加密 UDP 转发和语音 SQLite |
| `crates/rble-protocol` | 客户端与服务端共用的消息类型 |
| `crates/rble-core` | 账号请求、WebSocket、语音协议、DSP 和本地缓存 |
| `clients/desktop` | 原生端共享会话、语音状态投影和系统凭据库 |
| `clients/slint`、`clients/ios`、`clients/android` | [桌面](doc:slint)、[iOS](doc:ios) 和 [Android](doc:android) 原生界面 |
| `sdk/wasm`、`sdk/bot` | [插件 ABI 与示例](doc:wasm)、[Bun 机器人示例](doc:bots) |

## 第一次构建

在完整的 `rble` 检出目录，使用现代稳定版 Rust、C/C++ 编译器和 CMake。Linux 音频测试另需 pkg-config 与 ALSA 开发包。协议构建使用固定版本的 protoc。

```sh
cargo test --locked -p rble-accounts
cargo test --locked -p rble-core -p rble-desktop
cargo clippy --workspace --all-targets --locked -- -D warnings
```

Slint 工程有独立锁文件。涉及限时和设备的测试按[延迟验收](doc:latency)单独运行，避免并行编译干扰结果。

## 调通一个会话

通过[账号 API](doc:api)取得会话和一次性语音票据。完成[TLS 控制握手](doc:control)，用[语音数据报](doc:voice)交换 Opus。收到真实频道确认后再拉取[消息](doc:messages)，通过[事件流](doc:events)刷新。界面只接收[原生架构](doc:native)定义的状态更新。
