# 选择部署方式

一个 Rble 进程负责认证、频道、权限和语音转发。标准配置使用 SQLite 持久化状态，控制和媒体共用端口号，分别使用 TCP 和 UDP。

## 两种安装路径

| | Docker Compose | systemd |
|---|---|---|
| 适合 | 已有容器环境、离线交付 | 需要直接管理进程和文件的主机 |
| 运行身份 | UID 10001 | 独立系统用户 `rble` |
| 配置 | `/data/rble.ini` | `/etc/rble/rble.ini` |
| 数据库 | `/data/rble.sqlite` | `/var/lib/rble/rble.sqlite` |
| 日志 | `docker compose logs server` | `journalctl -u rble` |

两种示例默认都只在宿主机回环地址发布 64738。选一种即可。若同机部署多个实例，每个实例都要分配独立的数据目录和 TCP、UDP 端口对。

## 上线顺序

1. 选择 [Compose](doc:docker) 或 [systemd](doc:linux)，确认本机端口空闲。
2. 验证 TLS 握手、UDP 响应和账号策略。首次登录不要使用管理员账号。
3. 设置[外部访问策略](doc:network)，从另一台机器复测。
4. 保留[可恢复的备份](doc:backup)，再开始创建频道和用户组。

## 大陆网络环境

主机访问 GitHub 或基础镜像仓库不稳定时，先在能正常联网的构建机生成镜像归档，再校验并离线导入。参考[离线与镜像下载](doc:offline)。
