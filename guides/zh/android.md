# Android 10+ 原生端

Android [公开安装包](doc:downloads)仅支持 arm64-v8a。Kotlin 与 Jetpack Compose 通过 JNI 调用[共享内核](doc:native)。实际通话和后台使用见[手机指南](doc:mobile)。

## 构建和检查

在 Mac 或 Linux 安装 JDK 21、Bun、稳定 Rust、CMake 和 Android 命令行工具。设置 `JAVA_HOME` 和 `ANDROID_HOME`。审阅并接受适用的 SDK 许可后，从源码根目录执行。

```sh
rustup target add aarch64-linux-android --toolchain stable
sdkmanager 'platform-tools' 'platforms;android-37.2' 'build-tools;37.0.0' 'build-tools;36.0.0' 'ndk;29.0.14206865'
cargo fetch --locked
cd clients/android
./gradlew assembleDebug assembleDebugAndroidTest testDebugUnitTest lintDebug
bun --no-env-file check-apk.ts debug
```

构建 13 开始，Gradle 和 NDK 共用最低 API 29，目标 API 保持 37。构建流程核验 JNI 入口、ELF 最低 API、16 KiB 页面对齐、ABI 和安装包系统版本。调试与内部测试使用独立包名。正式构建还需生成第三方声明，使用自行保管的发行签名。详见[构建说明](https://github.com/isTrih/rble/tree/acbd7cfda101fec599ee5f75fab6f6ad4c9d620a/clients/android)。

## 音频与会话

登录前的连接检测只检查账号 HTTPS、语音 TLS 握手和一次 UDP 往返。试音在获得授权后录制 3 秒 Opus，结束或取消时清除内存中的音频。两项检查均不登录、不加入频道。试音在离开页面、切入后台或失去音频焦点时停止。

用户主动加入语音时才启动前台服务。Android 10 声明媒体播放，Android 11 起仅在录音时添加麦克风服务类型。各版本均要求录音授权。Android 10 和 11 使用系统扬声器开关与蓝牙 SCO，Android 12 起使用系统通话设备 API。支持画中画的设备在用户切出已接通的通话时进入小窗。系统回收权限、音频焦点丢失或耳机断开时保护采集。通话结束释放音频焦点和唤醒锁。麦克风和音频帧不会经 Compose 转发。

短期会话保留在进程内。选择保持登录时，用 Android Keystore 和 AES-GCM 保护一次性续期凭据，绑定服务器名。退出登录后清除。

构建 18 优先使用 Oboe 的 AAudio 低延迟路径，按 48 kHz 处理音频。录音按 10 毫秒请求回调，播放按硬件实际回调长度填充。设备不支持时回退到 CPAL。遇到断续时请记录是自己收听、别人收听还是双向，并查看本机诊断中的设备缓冲异常和网络丢包。

## 验收范围

用隔离的 ARM64 模拟器验证 Android 10、11、14 和 17 的登录前检测、拒绝麦克风权限、试音中断、注册、UDP、切频道、引用回复和后台返回。真机另测蓝牙、来电、游戏负载、厂商省电策略和耳到耳延迟。后续安装包升级见[分发设计](doc:release)。
