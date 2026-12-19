# 配置 S3 直传、MinIO 与 CDN

托管服务的数据库迁移 008 起支持可选媒体存储，默认关闭。账号服务只签发上传凭证、核对元数据和管理引用。文件从设备直达对象存储。桌面公开预览版暂未提供文件选择功能。

## 选择存储服务

可接入现有的 S3 兼容服务或自建独立存储。用专用私有桶和独立域名，分开账号服务、存储管理员与 CDN 的凭据。CDN 仅可读取 `media/` 下的成品。禁止公开写入、列举和读取暂存区。对象地址一旦分享，任何持有公开地址的人都可能访问。

[RustFS 编排与权限模板](https://github.com/isTrih/rble-docker/tree/feat/managed-community-storage/media)包含单节点示例。实际联调使用 RustFS 1.1.0。使用现有 MinIO 集群时，以其 HTTPS S3 API 入口作为签名地址，管理控制台只留在内网。为对象存储单独挂载持久盘、配置备份，尽量与语音分开主机和带宽。

上线前按所选版本逐项验证 SigV4 条件 PUT、带校验和的 HEAD、条件 CopyObject 和 DELETE。AWS S3、OSS、COS、R2 和 MinIO 的实际能力取决于版本和区域。如果长度或校验和未受约束，请保持关闭。

## 启用托管服务

从[托管部署](doc:managed)使用的 shell 和目录继续，保留原有配置。先在隔离环境演练迁移和恢复。把应用密钥分别写入 UID 10001 可读的两个 0600 文件，只配置文件路径。不要在日志中记录签名查询串。

| 配置项 | 含义 |
| --- | --- |
| `MEDIA_S3_ENDPOINT` | 客户端和账号服务都能直达的 HTTPS 根地址。不能带路径、凭据或查询参数 |
| `MEDIA_S3_REGION`、`MEDIA_S3_BUCKET`、`MEDIA_S3_STYLE` | 实际区域、专用桶名与寻址方式 `path` 或 `virtual` |
| `MEDIA_S3_ACCESS_KEY_FILE`、`MEDIA_S3_SECRET_KEY_FILE` | 应用专用身份的两个绝对路径 |
| `MEDIA_PUBLIC_BASE_URL` | 成品读取基址，可带路径。原生端支持 HTTP 和 HTTPS，公网推荐 HTTPS |
| `MEDIA_USER_QUOTA_BYTES` | 每位成员的总额度，默认 2 GiB，含有效预留 |
| `MEDIA_TOTAL_QUOTA_BYTES` | 可选全站配额。包含已确认、有效预留和待删除文件。为暂存、备份及对象元数据另留空间。 |

```sh
export COMPOSE_FILE="${COMPOSE_FILE}:compose.media.yaml"
docker compose config -q
```

只给需要上传的[角色](doc:roles)授予第 11 位。可按频道覆写。管理台查看占用与撤下内容需要第 21 位。原生客户端无需配置浏览器 CORS。数据库仅保存相对键，域名和协议可以独立切换。

## 同域名的独立 HTTPS 端口

在 RustFS 项目中叠加 `compose.rustfs-tls.yaml`，用 `RBLE_STORAGE_TLS_DIR` 挂载只读的服务证书链与私钥目录。存储账号与应用账号必须分离。RustFS 会每 5 秒检查证书更新。先在回环地址验证桶策略，再对外开放存储端口。

例如签名端点设为 `https://chat.example.org:64740`，发布基址设为 `https://chat.example.org:64740/rble-media`。公开读取仅限成品前缀 `media/`，不允许列桶、匿名写入或读取 `incoming/`。设备和账号容器都需要能通过同一个端点完成 TLS 验证。确认后再启用上传。

## 直传与确认

1. 客户端先用 `GET /api/v1/media` 读取开关和额度，再用 `POST /api/v1/media/uploads` 声明用途、MIME、字节数、宽高、时长和小写 SHA-256。每个成员最多有 8 笔待确认记录，60 秒内最多申请 20 次。
2. 180 秒内按签名直接 PUT 全部对象。请求必须匹配对象键、类型、长度、校验和及 `If-None-Match`。不向存储服务发送账号令牌。
3. 在申请后的 15 分钟内调用 `POST /api/v1/media/uploads/{id}/confirm`。服务重验权限，核对 HEAD，用 ETag 约束桶内复制，复查独立的成品键后一次发布。重复确认不会重复计费。

给 `incoming/` 单独设置 1 天生命周期。未确认的文件和复制临时占用会产生存储费用。撤下内容时还须清除 CDN 缓存并检查历史版本。

## 在设备上处理文件

| 用途 | 主文件 | 配套文件 |
| --- | --- | --- |
| 头像 | 静态基图，4 MiB，最长边 2048 | 可选同尺寸动画，12 MiB |
| [装扮](doc:assets) | 静态基图，12 MiB，最长边 4096 | 可选同尺寸动画，32 MiB |
| 图片 | 24 MiB，最长边 8192 | 必须有缩略图，2 MiB，最长边 2048 |
| 视频 | MP4 或 WebM，256 MiB，最长 1 小时 | 必须有海报，2 MiB，最长边 2048 |

静态图片可用 WebP、AVIF、PNG 或 JPEG，像素总数不得超过 4000 万。头像与装扮动画最长 120 秒。以下命令适用于已兼容 MP4 的输入，在客户端本地执行。

```sh
ffmpeg -i input.mp4 -c copy -movflags +faststart ready.mp4
ffmpeg -ss 1 -i ready.mp4 -frames:v 1 -vf "scale='min(640,iw)':-2" poster.webp
```

文件完成后再计算哈希。服务端不会解码或代理媒体，客户端要限制解码内存并复核格式。频道附件的使用范围见[消息设计](doc:im)。
