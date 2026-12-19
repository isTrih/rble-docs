# 账号 REST API

通过 `https://voice.example.org:64739/openapi.json` 读取所部署版本的 OpenAPI 契约。业务路由前缀是 `/api/v1`，请求和响应使用 JSON，时间戳使用 UTC Unix 秒。

## 验证服务

```sh
base=https://voice.example.org:64739
curl --fail --silent --show-error "$base/healthz"
curl --fail --silent --show-error "$base/readyz"
curl --fail --silent --show-error "$base/openapi.json" -o openapi.json
```

服务限制请求体为 32 KiB，HTTP 路由超时 15 秒。只发送元数据，禁止向 API 传媒体内容。开启[直传](doc:media)后，文件由对象存储接收。

## 建立会话

`POST /api/v1/register` 需要邀请码。`POST /api/v1/login` 传入用户名、密码、可选的 `remember` 和设备对象。下面是 Login 内部的 Device 示例。每次安装按服务器生成随机设备标识。

```json
{
  "device_id": "demo-desktop-01",
  "platform": "windows",
  "app_version": "0.1.0",
  "icon_pack_version": 1
}
```

后续请求用 `Authorization` 的 Bearer 方案。`GET /api/v1/me` 返回本人状态。恢复登录时，用系统凭据库中的一次性恢复凭据访问 `POST /api/v1/session/resume`，成功后替换旧值。`POST /api/v1/logout` 撤销当前会话。详见[会话管理](doc:identity)。

## 区分权限与故障

401 时清理失效访问凭据，403 时检查[角色与覆写](doc:roles)。409 时根据错误码重读当前资源。429 时退避，禁止立即循环重试。只给幂等操作或使用同一消息 nonce 的提交做自动重试。

[语音接入](doc:control)和[实时通知](doc:events)使用各自的授权路径。调试日志不要包含请求头、口令、邀请码、票据、IP 或完整请求体。
