# 配置文件

语音进程读取 UTF-8 INI。Rust 账号进程读取环境变量和权限受限的文件。把两种配置分开维护，避免在输出中展开敏感值。

## 语音设置

容器内的 `/data/rble.ini` 对应托管宿主机的 `voice/rble.ini`。systemd 示例读取 `/etc/rble/rble.ini`。下表列出常用项。

| 名称 | 作用 |
|---|---|
| `host`、`port` | 进程监听地址、TCP 与 UDP 共用的端口号 |
| `database` | 语音 SQLite 文件，路径必须可持久写入 |
| `users` | 服务允许的同时在线人数 |
| `bandwidth` | 单用户带宽限制，单位 bit/s，过低会使客户端扩大每包时长 |
| `allowping` | 是否响应状态探测，容器检查依赖此项 |
| `sslCert`、`sslKey` | PEM 证书链和私钥文件路径 |
| `allowhtml` | 遗留文本 HTML 策略，示例关闭 |

## 托管账号设置

`RBLE_ACCOUNT_DIR` 存放 `registry.sqlite`，`RBLE_PRIVATE_DIR` 存放初始化邀请和 HTTPS 证书。`RBLE_AUTH_SOCKET` 指向双方容器共享的私有路径。旧的 `RBLE_ACCOUNTS_DB` 直接读库方式会导致启动拒绝。

`RBLE_ADMIN_ORIGIN` 控制[管理台](doc:console)。`RBLE_CORS_ORIGINS` 控制允许的浏览器来源。邀请预设见[账号](doc:identity)，`CZDB_DIR` 和独立卷见[归属地](doc:region)。

## 检查并生效

用 `docker compose config -q` 检查结构。对[可重载项](doc:reload)使用信号。端口、进程环境、数据路径和镜像变更安排到维护窗口，重建前先做[备份](doc:backup)。
