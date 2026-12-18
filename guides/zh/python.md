# 上游 Python 绑定

本页用于识别仍在使用 Python 和 ZeroC Ice 的旧程序。Rble 的新增部署工具使用 Bun，通用管理操作优先走[账号 API](doc:api)。

## 识别生成模块

在隔离环境检查 zeroc-ice 与服务端 Ice 版本。1.5 的 `slice2py MumbleServer.ice` 会生成 MumbleServer 模块及辅助文件。旧包若仍导入 Murmur，先核对名称空间和发布系列。

## 检查生命周期

脚本应初始化 communicator，解析代理，检查 Meta 类型，读取指定虚拟服务器，结束时销毁 communicator。明确超时和失败重试次数。遇到接口不匹配时，回到[生成绑定](doc:compile)检查 Slice 来源。
