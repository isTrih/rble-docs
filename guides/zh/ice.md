# ZeroC Ice 管理接口

上游使用 ZeroC Ice 进行远程过程调用。Slice 文件定义数据类型和方法。不同语言的生成代码共享同一个接口版本。

## 识别版本

1.5 系列的接口文件为 `src/murmur/MumbleServer.ice`。更早的版本可能使用 Murmur 命名。生成绑定前核对服务端发布版本、Slice 和 Ice 运行时，参见[编译参考](doc:compile)。

## 读取服务对象

旧式管理程序先获取 Meta 对象，再选择其中一台虚拟服务器。对无效对象、连接超时和已停止服务器分别处理。先核对[监听与授权](doc:endpoint)，再查看 [Python 绑定](doc:python) 或 [PHP 绑定](doc:php)。
