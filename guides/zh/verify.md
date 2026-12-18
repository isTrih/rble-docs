# 上线前验收

在隔离实例上使用两个临时成员和一台管理设备，分别检查服务、账号、语音与消息。不要在有真实成员的服务器上演练中断。

## 健康与证书

沿用[托管部署](doc:managed)中的 Compose 文件顺序和项目名，执行下列只读检查。

```sh
docker compose ps
docker compose exec -T accounts rble-accounts check
docker compose exec -T server rble-health
docker compose port server 64738
docker compose port --protocol udp server 64738
docker compose port accounts 64739
```

`check` 验证本机认证套接字。`rble-health` 发送本地 UDP 查询。两者都通过后，继续验证[两条 TLS 链](doc:network)。账号服务的 `/healthz` 检查进程，`/readyz` 还会读数据库。

## 真实会话

1. 用一次性管理员邀请创建 Owner，再签发两份普通邀请。确认已耗尽的邀请不能重用。
2. 两名成员进入同一频道，分别发言，检查双方显示 UDP。逐个切换闭麦和扬声器，切频道再返回。
3. 测试主频道公共置顶和引用，确认纯语音频道拒绝写消息。尝试进入受 ACL 约束的频道，确认拒绝后仍在原频道。
4. 管理员撤销其中一台设备，检查旧 API 会话失效、事件连接断开、语音下线，另一人保持在线。

## 记录性能与恢复点

记录版本、架构、设备采样周期、连接方式，以及[延迟与音质测试](doc:latency)中的分位数。不要附带真实用户名、IP、邀请码或会话原文。最后用[备份](doc:backup)恢复到另一组目录，重新验证两名测试成员的频道和权限。
