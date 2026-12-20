# 共享 Rust 内核

桌面、iOS 和 Android 共享协议、网络和音频处理。桌面端直接调用 Rust，iOS 经 C ABI、Android 经 JNI 使用相同会话。原有 macOS SwiftUI 工程和上游客户端留作参考。

## 平台边界

| 目标 | UI 和图形 | 交付范围 |
|---|---|---|
| Windows 10 22H2+ x64 | Slint、wgpu DX12 | 首版桌面端 |
| macOS 26+ | Slint、wgpu Metal | 首版桌面端 |
| iOS 26+ | SwiftUI | [iPhone 测试版](doc:downloads) |
| watchOS 26+ | SwiftUI、LiveCommunicationKit | [随 iPhone 安装，独立登录](doc:ios) |
| Android 10+ arm64-v8a | Kotlin、Compose | [Android 安装包](doc:downloads) |

`rble-core` 使用 rustls、Tokio、Opus、CPAL 和 SQLite。发布端只编入自己的 UI 和协议实现。凭据写入系统安全存储，安装标识按服务器分离，用户响度偏好再按当前账号和稳定成员 ID 隔离。

手表直接通过 URLSession 访问社区，使用 Network.framework 连接语音服务。复用 Rust 的 `voice-codec` 与语音协议实现，不依赖手机转发。通话接手需要成员确认，服务端会先检查目标频道准入权限。

## 线程与生命周期

音频回调只做采样转换、无锁队列和唤醒。独立线程处理重采样、混音、回声消除与编码。设备打开与关闭另有所有者线程，避免权限弹窗阻塞播放。UI 只订阅说话状态变化。麦克风和 PTT 使用独立控制通路，释放时使旧代待发语音失效。

## 游戏与显存预算

无状态变化时不安排连续重绘。托盘或最小化应暂停 UI、释放非核心纹理并保留语音。游戏模式和减少动态效果都选择[静态基图](doc:assets)。共享 LRU 默认 64 MiB，上限 128 MiB，按解码后字节计费。离屏资源应卸载。

用[桌面指南](doc:slint)测试双屏和后台行为，按[延迟指南](doc:latency)复测语音。LRU 只限制受它管理的纹理，驱动和渲染器的总显存另需实测。
