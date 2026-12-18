# 测量语音延迟和音质

先记录双端硬件、系统、实际采样率、回调帧数、网络和处理选项。正常说话、短句首字、双讲和断网恢复分开测试。每轮保留 P50、P95、P99、最大值和丢帧数。

## 在开发机复测

在空闲主机的 `rble` 根目录运行 release 测试。第一组测纯信号与双讲，第二组模拟独立采播时钟。两者都不打开真实麦克风。

```sh
cargo test --locked --release -p rble-core --test quality -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency different_devices -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency mixing_budget -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency -- --test-threads=1
```

观察原始帧保留率、算法信号偏移和双讲近端电平。PLC 和 FEC 修复帧单独计数。合成信号相关度只能帮助识别回归，听感还要用固定语料盲听。多人混音用相同人数和编译配置对比。

## 读懂数据

| 指标 | 覆盖范围 |
|---|---|
| UDP RTT | 一次探测往返，包含两段网络 |
| DSP + encode + relay + decode | 送入处理到接收端解码完成的耗时 |
| 信号偏移 | 编解码前瞻和处理后的波形位移 |
| 模拟采播 | 从每格首样本到模拟播放回调，受设备周期和时钟偏差影响 |
| 声学端到端 | 实际声源到对端声输出，包含全链路 |

在专用回环实例运行 `paced_opus_relay` 需要私有测试 CA、测试邀请和 `RBLE_TEST_ROOT`，会创建临时成员。先确认两端都走 [UDP](doc:voice)。循环转发的 P99 测试门槛为 30 ms，收包率至少 99%。该门槛只适用于本机转发。各段分位数不能直接相加。

## 真实设备验收

把离线测试信号同时送到参考轨和采集端，在同一台记录设备上采集参考及远端输出。保持安全音量并隔离声学串扰。互相关求两个通道的时间差，先扣除测试设备自身延迟。对每个输入输出组合重复多轮，标明冷启动和连续发言。

有线、蓝牙和外放分别测。加入游戏负载、2% 丢包、乱序、短暂封锁 UDP 再放开，记录首字缺失、卡顿、时延恢复和回声。切换频道、松开 PTT 后确认无旧音串出。发现退化时先比对回调欠载、编解码和路由，再调整缓冲。
