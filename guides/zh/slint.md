# Slint 桌面端

Windows x64 和 macOS 共用 `clients/slint`。Slint 1.18.1 负责界面，winit 接收窗口事件，FemtoVG 通过 wgpu 提交给 DX12 或 Metal。语音归共享的 [Rust 内核](doc:native)管理。

## 本地构建

在 `rble` 仓库安装稳定版 Rust 1.92 或更新版本、CMake、Bun 和本机 C++ 工具链。Windows 原生打包用 MSVC x64，Mac 需要 macOS 26 SDK。打包还要用 cargo-about 收集许可证。

```sh
cargo install cargo-about --version 0.9.3 --features cli --locked
cargo test --locked --manifest-path clients/slint/Cargo.toml
```

在相应平台选择一条命令。Mac 交叉构建 Windows 还需 Rust 的 `x86_64-pc-windows-gnu` 目标与 MinGW-w64。产物和 SHA-256 写入 `build/slint`。正式发布前另做平台签名和实机验收。

```sh
bun clients/slint/package.ts macos
bun clients/slint/package.ts windows
```

## 窗口和热键

登录窗口采用竖向布局。主窗、托盘和简易浮窗共享会话。按键说话默认选择 F8，快捷键冲突时换键，松开时立即停止发送。测试前检查系统麦克风权限。参见[快捷键](doc:shortcut)。

## 游戏场景验收

双屏上让外屏显示频道，在主屏启动全屏游戏。分别检查自动检测和手动游戏模式，确认说话指示只随状态跳变。最小化和恢复主窗，记录 GPU 提交和显存变化，再运行[语音延迟测试](doc:latency)。截图预览不能证明游戏帧时间或实际驱动开销。
