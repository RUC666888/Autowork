# 职场口语训练站 · 部署到自有云服务器指南

本站为**纯前端静态站点**（HTML + CSS + JS，无后端、无数据库）。
部署只需三步：**传文件 → 起 Web 服务 → 开端口**。

---

## 方式一：Nginx（生产推荐）

### 1. 上传并解压
把 `workplace-english-deploy.zip` 传到服务器，例如用 scp：
```bash
# 在你本地电脑执行（不是服务器上）
scp workplace-english-deploy.zip user@你的服务器IP:/tmp/
```
然后 SSH 登录服务器解压：
```bash
ssh user@你的服务器IP
sudo mkdir -p /var/www/workplace-english
sudo apt update && sudo apt install -y unzip   # CentOS 用 yum install -y unzip
sudo unzip /tmp/workplace-english-deploy.zip -d /var/www/workplace-english
```

### 2. 配置 Nginx
```bash
# 安装
sudo apt install -y nginx        # CentOS: sudo yum install -y nginx
# 写入配置（参考同目录 nginx.conf.example，按需改 server_name / root）
sudo cp deploy/nginx.conf.example /etc/nginx/conf.d/workplace-english.conf
sudo nano /etc/nginx/conf.d/workplace-english.conf   # 改 your-domain / 1.2.3.4 和 root 路径
# 校验并重载
sudo nginx -t && sudo systemctl reload nginx
sudo systemctl enable nginx
```

### 3. 开放防火墙端口
```bash
# 云厂商安全组 + 系统防火墙都要放行 80（HTTPS 再放 443）
sudo ufw allow 80/tcp            # CentOS 用 firewall-cmd --add-port=80/tcp --permanent && firewall-cmd --reload
```
浏览器访问 `http://你的服务器IP` 即可。

---

## 方式二：一行命令（临时演示，无需装 Nginx）

如果没有 root 或只想快速看效果，用 Python 内置服务器：
```bash
cd /var/www/workplace-english
python3 -m http.server 8080
```
然后访问 `http://你的服务器IP:8080`。（注意：这是前台进程，关掉就停；生产请用 Nginx。）

---

## 方式三：Docker（如果你习惯容器）
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
```
```bash
docker build -t workplace-english .
docker run -d -p 80:80 workplace-english
```

---

## 重要说明（部署前必读）

1. **进度只存在浏览器本地**：本站用 localStorage 保存学习进度，数据留在**访问者自己的浏览器**。换设备 / 清缓存会丢，没有账号登录。若要跨设备云同步，需另加后端 + 数据库（可单独找我做）。
2. **语音功能依赖浏览器**：🔊 听发音、🎙️ 麦克风跟读都是浏览器原生能力，部署到任何服务器都照常工作，但**跟读识别仅 Chrome / Edge 支持**，且首次需允许麦克风权限。
3. **口音听力**：L4 听力里的英/印/澳口音取决于访问者电脑已安装的 TTS 语音包，默认多为美音。
4. **更新站点**：改完源码后重新打包 zip，覆盖 `/var/www/workplace-english` 目录并 `nginx -s reload` 即可。

需要我帮你做「云端账号 + 进度同步」的后端版本，随时说。
