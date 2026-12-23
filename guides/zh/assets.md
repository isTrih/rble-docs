# 动静资产与九宫格气泡

每件使用图片的[装扮](doc:cosmetics)都必须有可独立绘制的静态基图。仅纯文字头衔允许省略 `asset` 或传 `null`。读取时根据 `text_only`、文字和 `color` 绘制，无需请求图片。服务端验证 AssetDescriptor 和样式字段，客户端按能力选取静态或动态版本。

## 三种头衔

| 显示方式 | 写入目录 | 客户端显示 |
| --- | --- | --- |
| 文字 | 省略 `asset`，填写 `style.text` | `text_only` 为真，按内容宽度布局 |
| 纯图片 | 提供 `asset`，省略 `style.text` | `image_only` 为真，等比限高，`label` 供读屏 |
| 图片加文字 | 同时提供 `asset` 和 `style.text` | 底板上叠加文字 |

文字颜色优先读取 `style.text_color`，其次读取 `style.color`。可单独设置 `style.background_color`。颜色为 `#RRGGBB` 或 `#RRGGBBAA`，末两位表示不透明度。公开引用返回 `color` 和 `background_color`。旧服务省略新字段时按原先的图文模式渲染。

## 描述符和格式

对象键不超过 512 字节，使用斜线分隔非空路径段。段内只允许 ASCII 字母、数字、点、短横线和下划线，禁止单独的点或双点。每边 1 至 8192 像素，总面积最多 16,777,216 像素。静态格式为 `webp`、`avif`、`png` 或 `jpeg`。

动态键与动态格式必须成对提供，且与静态键不同。支持声明 `rive`、`dotlottie`、`animated_webp`、`animated_avif`、`hevc_alpha` 和 `webm_alpha`。不使用 GIF。渲染参数可指定 1 至 120000 毫秒时长、循环、0 到 1 的透明度和归一化锚点、0.05 至 8 倍缩放和不超过 4096 的绝对偏移。

装扮编辑器按文件内容识别动态 WebP。`.awebp` 和 `.webp` 都用 `image/webp` 上传，描述符的 `animated_format` 填 `animated_webp`。`static_key` 指向从首帧生成的静态图。

## 气泡示例

```json
{
  "kind": "chat_bubble",
  "name": "Tide",
  "asset": {
    "static_key": "bubbles/tide/base.webp",
    "static_format": "webp",
    "animated_key": "bubbles/tide/glow.riv",
    "animated_format": "rive",
    "width": 128,
    "height": 80,
    "render": { "looping": true, "opacity": 0.95 }
  },
  "style": {
    "insets": [16, 18, 16, 24],
    "fixed_regions": {
      "corners": [true, true, true, true],
      "edges": [[300, 700], null, null, null]
    },
    "text_box": { "x": 40, "y": 24, "size": 32 },
    "padding": [12, 28, 12, 20],
    "text_color": "#193534",
    "link_color": "#005B61"
  }
}
```

`insets` 按上、右、下、左排列，单位为原图像素。两个相对边距之和必须小于相应边长。上例的原图是 128 × 80，竖线位于 x = 24、110，横线位于 y = 16、64。上下边只横向拉伸，左右边只纵向拉伸，中间 86 × 48 的区域沿两轴拉伸。默认四角按模板比例固定，短消息要留足两侧边角和中间伸缩区的最小空间。解码尺寸变化时先把切线换算到当前帧的像素坐标。

`text_box` 标记原图上一个「字」的位置。`x`、`y` 是左上角坐标，`size` 是正方形边长，均为原图像素。字框必须完整落在图内，边长大于零。统一缩放比例为 `min(16 / size, 128 / width, 96 / height)`。上例缩放比例为 0.5，字框到四边的距离换算成 `[12, 28, 12, 20]` 个逻辑单位。这个比例与行数和消息长度无关。文字保持正常字号。

按本人发送的视角上传尖角朝右的图。显示他人消息时，水平镜像底图，左右切线和文字留白也随之对调，文字保持正向。`text_color` 和 `link_color` 分别控制正文和链接。保留原图透明区域，透明度乘以 `render.opacity`。`corner` 是独立的可选角标。

包含字框时服务端也会保存兼容旧客户端的 `padding`，每边最多 32。没有字框的旧模板仍使用原有 `padding`，服务端接受每边最多 1024，客户端按 0 至 32 显示。

气泡和资料卡边框支持可选的 `style.fixed_regions`。四个角按左上、右上、右下、左下排序，各自用布尔值开关。四条边按上、右、下、左排序，`null` 允许整段拉伸。省略整个字段时固定四角，四边均不设固定段。

上例的 `[300,700]` 保留上边两条竖线之间 30% 至 70% 的图案。水平边从左向右量，垂直边从上向下量。位置用千分比表示，要求 `0 < start < end < 1000`，对应边厚度大于零，两根垂直于该边的切线之间至少有 3 个原图像素。文字仍由字框定位。

**资料卡封面与边框** 分别保存。成员直传用途为 `profile_cover` 的静态图（最多 4 MiB，每边至多 2048 像素），确认后用 `PUT /api/v1/me/cover` 提交 `upload_id`，用 `DELETE /api/v1/me/cover` 移除。

装扮库的 `profile_background` 是叠在整张卡片上方的边框。中间留透明区域，渲染时在圆角裁剪区外预留空间，并让点击穿过边框。以下样式给顶部的皇冠多留了空间，左右联动，上下独立。

```json
{
  "kind": "profile_background",
  "name": "Crown",
  "asset": {
    "static_key": "frames/crown/base.webp",
    "static_format": "webp",
    "width": 400,
    "height": 480
  },
  "style": {
    "frame_outsets": [24, 16, 12, 16],
    "frame_links": [true, false],
    "frame_outset": 24
  }
}
```

仅 `profile_background` 可设置这三个字段。

- `frame_outsets` 按上、右、下、左排列。每边取 0 到 48 的整数，单位为逻辑像素。`insets` 仍用原图像素。
- `frame_links` 依次控制左右联动、上下联动，默认 `[false, false]`。提交时每对已联动的边必须取相同值。
- 读取旧模板时，缺少 `frame_outsets` 就把 `frame_outset` 应用于四边，两者都缺省时每边取 16。服务端保存时会把四边最大值写入 `frame_outset`，供旧客户端统一外扩。

## 加载与缓存

登录后请求 `GET /api/v1/assets/{id}`。取成员名片里的 `asset_id` 和 `revision`，核对 `cosmetic.revision` 后再渲染当前样式。`resources` 只列出已经确认且与这件装扮绑定的主图、动图、附加层和角标。旧客户端仍能读取 `static_file`。个人头像没有目录样式。手填对象键不会自动增加读取权限。

原生端优先使用 WebP、JPEG 或 PNG 静态图。可播放的 Animated WebP 原图每边最多 1024 像素，2 至 36 帧，全部帧合计最多 2400 万像素。播放时最长边不超过 320 像素，帧间隔至少 100 毫秒。使用其他动态格式时请配一张兼容的基图。上传成品和按需下载的图像共用[本机媒体缓存](doc:chat)。

## 客户端降级

先显示 `static_key`。游戏模式、减少动态效果、解码失败或不支持格式时停用动画。隐藏窗口时停止提交并释放纹理。业务缓存按资产 ID 和修订号失效。用[直传方案](doc:media)准备每个变体，不能在音频线程拉取和解码。
