# 在线重载

语音进程和账号进程分别处理信号。发送前确认 Compose 项目、服务名、配置文件和当前版本。保存旧文件以便恢复。

## 语音 INI

语音服务只重读下列项目，省略的项保持原值。文件必须是可读的非空 UTF-8 INI，最大 1 MiB。空白值、类型错误或超限会拒绝整批变更。

| 项 | 允许范围 |
|---|---|
| `registerName`、`serverpassword` | 非空，最长 512 个 UTF-16 代码单元 |
| `welcometext` | 非空，最长 8192 个 UTF-16 代码单元 |
| `timeout` | 5 至 3600 秒 |
| `bandwidth` | 新版托管内核支持在线调整为 16000 至 558000 bit/s |
| `textmessagelength` | 1 至 65535，适用于旧版文字协议 |

带宽变更按用户生效。默认 558000 bit/s 支持 [10 ms 分包](doc:voice)。下调前先验证客户端对 20 和 40 ms 分包的支持。旧版独立语音镜像不含这项在线调整。

`serverpassword` 只影响独立访客登录。不能用空值在线清除。托管认证由账号服务决定。

## 发送信号

在受保护的目录原子替换配置并保留权限。Compose 项目使用第一条，systemd 实例使用第二条。使用一个测试连接核对变化。

```sh
docker compose kill -s SIGHUP server
```

```sh
sudo systemctl reload rble
```

语音端口、TLS 文件、数据库和进程环境另需维护窗口。更换镜像前遵循[备份与恢复](doc:backup)。

## 账号证书和归属地

更新账号服务 `private/cert.pem` 和 `private/key.pem` 后发送 `docker compose kill -s SIGHUP accounts`。新连接应看到新证书。加载失败时保留原证书。外部替换[IP 库](doc:region)时使用 `SIGUSR1`，内置更新成功后会自动切换。
