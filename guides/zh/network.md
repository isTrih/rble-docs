# 网络与 TLS 证书

语音和账号使用同一个主机名。原生客户端只允许输入主机名或 IP，固定连接两个端口。

## 端口与路径

| 端口 | 用途 | 检查重点 |
|---|---|---|
| 64738 TCP | TLS 控制和后备语音隧道 | 支持原始 TCP，不能只走 HTTP 反代 |
| 64738 UDP | 加密语音、探测 | 入站和回程均可达，映射到同一语音实例 |
| 64739 TCP | HTTPS、WSS 和可选管理台 | 证书、来源和 WebSocket 升级 |

Compose 默认绑定 `127.0.0.1`。决定允许哪些网络访问后，在维护窗口给 `RBLE_BIND_IP` 选择目标接口地址，重新应用对应项目。容器内 `host=0.0.0.0` 不代表外部已可达。不要把内部 Unix 套接字或数据库暴露到网络。

## 证书验证

证书的 SAN 必须包含用户输入的 DNS 名称。用 IP 访问时需要对应的 IP SAN。桌面和手机原生客户端使用 Rust 信任链，请提供受信任 CA 的完整服务端链。用实际域名替换示例，在已授权主机验证回环映射。

```sh
host=voice.example.org
curl -fsS --resolve "$host:64739:127.0.0.1" "https://$host:64739/readyz"
openssl s_client -connect 127.0.0.1:64738 -servername "$host" -verify_hostname "$host" -verify_return_error -brief </dev/null
```

证书轮换时分别核对两个容器内的文件。账号服务支持[重新读取证书](doc:reload)。不要关闭校验，或把测试 CA 加进发行包。

## 反向代理与来源

`RBLE_CORS_ORIGINS` 按逗号列出精确 HTTPS 来源，无路径、通配符或末尾斜杠。原生端通常不用设置。管理页面使用[同源配置](doc:console)。服务按实际连接对端记录来源，忽略客户端提交的转发头。反向代理会使来源和限流聚合到代理地址。参见[归属地与隐私](doc:region)。
