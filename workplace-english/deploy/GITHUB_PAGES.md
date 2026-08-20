# 职场口语训练站 · 部署到 GitHub Pages（免费公网托管）

适合纯静态站点：免费、自动 HTTPS、公网稳定、不收服务器运维费。
部署后网址形如：`https://<你的用户名>.github.io/<仓库名>/`

---

## 方式 A：完全自己操作（最省心，不用给任何人凭证）

1. 登录 GitHub，新建一个**公开**仓库（名字随意，例如 `workplace-english`）。
2. 把本目录所有文件（index.html、*.js、styles.css、.nojekyll 等）上传到仓库：
   - 最简单：在仓库页面点 **Add file → Upload files** 直接拖进去；
   - 或用 Git：
     ```bash
     git init
     git add .
     git commit -m "init workplace english site"
     git branch -M main
     git remote add origin https://github.com/<你的用户名>/<仓库名>.git
     git push -u origin main
     ```
3. 开启 Pages：仓库 **Settings → Pages → Build and deployment → Source 选 "Deploy from a branch" → Branch 选 `main` / 目录 `/(root)` → Save**。
4. 等 1~2 分钟，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可。

> 注意：仓库根目录已放 `.nojekyll`，可避免 GitHub 用 Jekyll 误处理静态资源。

---

## 方式 B：让 AI 代你 push（需你提供 GitHub Token）

1. 在 GitHub **Settings → Developer settings → Personal access tokens → Tokens (classic)** 生成一个 token，勾选 `repo` 权限。
2. 把 token 和你的用户名发给我，并**明确授权我连接你的 GitHub 推送**。
3. 我会帮你 `git init / commit / push` 并贴出开启 Pages 的步骤（Pages 开关需在网页上点一下，AI 无法直接开）。

⚠️ 安全提醒：token 等同于你账号的写权限，用完建议立即在 GitHub 撤销（revoke）。不要发到公开场合。

---

## 与云服务器的取舍

| 维度 | GitHub Pages | 自有云服务器 |
|---|---|---|
| 费用 | 免费 | 约 ¥38~200/年 |
| 运维 | 零 | 需自己管 Nginx/系统/安全 |
| 自定义域名 | 支持（CNAME） | 支持 |
| 后端/数据库 | 不支持（纯静态） | 支持 |
| 适合 | 个人学习站、作品集 | 要加账号/云端进度/后端 |

本站当前是纯前端 + 浏览器本地存储，**GitHub Pages 完全够用**。若以后想做"跨设备云端进度同步 + 多用户"，再迁到云服务器加后端即可。
