# 同频事务所 · 情侣默契测试 Online

在线双人版：一人创建房间，另一人通过邀请链接或 4 位房间码加入。两个人各自在自己的手机/电脑上回答同样的 12 道题，等双方都答完后，服务器实时算出默契指数，两边同时揭晓结果。

## 本地运行

需要 Node.js 20 或以上。

```bash
cd couple-quiz-online
npm install
npm start
```

打开 <http://localhost:3000>。

如果想让同一 WiFi 下的另一台设备加入：

- 启动日志会打印 `LAN: http://192.168.x.x:3000`。
- 用这个局域网地址打开页面，页面里的邀请链接会自动使用局域网 IP。
- 如果对方打不开，检查 Windows 防火墙是否允许 Node.js 的 3000 端口入站。

## 玩法

1. A 输入昵称，点击「创建房间」，获得 4 位房间码和邀请链接（形如 `https://你的域名/room/1234`）。
2. B 打开邀请链接，或输入房间码加入。
3. 任意一方点击「开始答题」，两边同时进入答题。
4. 各自回答 12 道题，页面会实时显示对方答到第几题，但不会暴露答案。
5. 双方都答完后，房间自动结算，两边同时看到同一个结果。
6. 结果页可以保存 1080×1440 的 PNG 卡片、复制文字，或在双方都在线时「再来一局」。

## 部署到免费云平台

项目已经包含 [render.yaml](render.yaml)，可以直接用 Render 的 Blueprint 部署：

1. 把整个 `couple-quiz-online` 文件夹推到 GitHub 仓库。
2. 打开 Render，选择 **New → Blueprint**，连接仓库，Render 会读取 `render.yaml`。
3. 创建后等待构建完成，打开 Render 给出的 `https://xxx.onrender.com` 地址。
4. 把这个地址发给对方即可。房间邀请链接会自动带上 `/room/房间码` 路径。

也可以手动创建 **Web Service**：

- Build Command: `npm install`
- Start Command: `npm start`
- 环境变量：`NODE_VERSION=22`（可选）

### 免费平台注意事项

- Render 免费实例在一段时间无访问后会休眠，首次唤醒需要一些时间；休眠或重启会清空内存里的房间。
- 只适合两个人临时玩，不需要账号、数据库或持久化。
- 如果要长期保存结果、支持更多房间或账号体系，需要再接入 Redis/数据库，并把房间改为持久化存储。

## 可选环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `PORT` | `3000` | 服务端口，Render 会自动注入 |
| `HOST` | `0.0.0.0` | 监听地址 |
| `ROOM_TTL_MS` | `1800000` | 房间空闲多久后清理（毫秒，默认 30 分钟） |
| `PUBLIC_URL` | 空 | 对外访问地址。设置后邀请链接会使用它，适合自定义域名/反向代理 |
| `NODE_ENV` | 空 | 生产环境可设为 `production` |

## 技术结构

```text
couple-quiz-online/
├─ server.js          # HTTP 静态服务 + WebSocket 房间服务
├─ public/
│  ├─ index.html      # 页面结构
│  ├─ styles.css      # 原有视觉样式
│  ├─ online.css      # 联机版新增组件
│  └─ app.js          # 联机 UI、WebSocket 客户端、结果卡片
├─ test/room.test.js  # WebSocket 房间协议测试
├─ render.yaml        # Render 免费部署配置
├─ Dockerfile
└─ package.json
```

- 服务端只保存内存中的房间状态，不落库、不记录作答。
- 房间通过 4 位房间码 + 随机 token 区分，token 存在浏览器 localStorage，刷新后可自动回到原房间。
- 双方答案在结算前不会互相发送，只有 `progress`（进度数字）会同步。
- 同一房间最多两人；双方都答完后，服务端统一计算分数，避免两边结果不一致。

## 测试

```bash
npm test
```

测试会启动一个独立的测试端口，验证：

- 创建/加入房间
- 双方作答后结果一致
- 断线后用 token 重连并保留答案
- 房间满员、无效房间码的错误处理

## 说明

这是一份可直接运行、可直接部署的联机版本。公网永久上线需要你自己的 Render（或其他 Node 托管平台）账号；本仓库不包含任何账号凭证。
