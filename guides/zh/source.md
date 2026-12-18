# 来源与版本

Rble 由[三氢 @istrih](https://github.com/isTrih)开发和维护，基于 Mumble 的开源语音协议与服务端演进。项目独立发布。开发分支和实际部署版本可能不同。

## 对照源代码

- [rble](https://github.com/isTrih/rble) 包含语音服务、Rust 账号与共享内核、原生客户端和上游参考源码。
- [rble-docker](https://github.com/isTrih/rble-docker) 包含构建、Compose 与隔离测试。
- [rble-docs](https://github.com/isTrih/rble-docs) 保存此站双语内容和上游 Hugo 原稿。
- [Mumble 官网](https://www.mumble.info/) 与[上游文档快照](https://github.com/isTrih/rble-docs/tree/f15a702967ba20fd6755739acee340de25c44553/hugo/content/documentation)用于核对历史行为。

部署前记录两个仓库提交、镜像摘要和数据库迁移版本。接口差异优先核对运行服务的 [OpenAPI](doc:api)。参考页面按原始路径提供来源和[许可](doc:license)。

## 关于归属地数据

可选的[归属地](doc:region)使用 [czdb-rs](https://github.com/isTrih/czdb-rs) 和[纯真 CZ88](https://www.cz88.net/)数据库。感谢数据提供方。数据许可与软件许可分开，使用者需自行取得适用授权。本站和客户端不分发数据库或查询密钥。
