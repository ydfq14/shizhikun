# 手动部署指导

> 适用对象：把本项目（`d:\Project\Visual Studio Code\个人网站`）部署到 Linux 云服务器 `47.243.107.4`。
> 部署方式：本地构建 + `scp` 上传 + Nginx 提供静态文件访问。

## 0. 服务器信息速查

| 项 | 值 |
| --- | --- |
| 公网 IP | `47.243.107.4` |
| 私网 IP | `172.19.34.76` |
| 实例名 / ID | `Ubuntu-qowm` / `8925f73e613c4fdeb4dd5acdacd4b403` |
| 系统 | Ubuntu 20.04 |
| 规格 | 2 vCPU / 0.5 GiB / ESSD 20 GiB |
| SSH 端口 | `22`（默认） |
| 登录用户 | `admin` |
| 站点目录 | `/var/www/personal-site` |
| Nginx 配置 | `/etc/nginx/sites-available/personal-site` |
| 启用软链 | `/etc/nginx/sites-enabled/personal-site` |

---

## 阶段 0：服务器安全组放行

> 阿里云的安全组是外面访问的"第一道墙"，这一步不做，后面都白搭。

进入阿里云控制台 → ECS → 实例 `47.243.107.4` → 安全组 → 入方向 → 手动添加：

| 端口 | 协议 | 源 | 说明 |
| --- | --- | --- | --- |
| 22 | TCP | 你家里 / 公司的公网 IP（不要写 `0.0.0.0/0`） | 给你 SSH 用 |
| 80 | TCP | `0.0.0.0/0` | 给浏览器访客用 |

> 不知道家里 IP：浏览器访问 `https://ifconfig.me` 看。

---

## 阶段 1：本地准备（PowerShell）

打开 PowerShell：

```powershell
cd "d:\Project\Visual Studio Code\个人网站"
```

设置本次部署的连接信息：

```powershell
$env:SERVER_USER = "admin"
$env:SERVER_IP   = "47.243.107.4"
$env:REMOTE_DIR  = "/var/www/personal-site"
$env:SSH_PORT    = "22"
```

**成功标志**：四个 `$env:` 都不报错，命令回显时显示这四个值。

可选：先确认 `dist/` 还在（最近一次本地构建已生成）：

```powershell
Test-Path "d:\Project\Visual Studio Code\个人网站\dist\index.html"
```

应该返回 `True`。

---

## 阶段 2：服务器初始化（第一次部署才需要）

### 2.1 SSH 首次登录

```powershell
ssh -p 22 "${env:SERVER_USER}@${env:SERVER_IP}"
```

- 首次会提示 `Are you sure you want to continue connecting (yes/no/[fingerprint])?`，输 `yes`
- 然后输服务器密码

**成功标志**：看到 `Welcome to Ubuntu 20.04 ...` 且光标变成 `admin@xxx:~$`

> 退出 SSH 输 `exit` 或按 `Ctrl+D`

> **密码忘了**：阿里云控制台 → ECS → 实例 → 更多 → 重置实例密码 → 重启

### 2.2 装 Nginx + 建站点目录

**整段在 SSH 会话里执行**（一条一条粘，每条等执行完）：

```bash
sudo apt update
sudo apt install -y nginx
```

**成功标志**：

```bash
nginx -v
# nginx version: nginx/1.18.0 (Ubuntu)
```

继续：

```bash
sudo mkdir -p /var/www/personal-site
sudo chown -R $USER:$USER /var/www/personal-site
ls -ld /var/www/personal-site
```

**成功标志**：最后一行显示类似 `drwxr-xr-x 2 admin admin 4096 ... /var/www/personal-site`

### 2.3 写入 Nginx 站点配置

```bash
sudo tee /etc/nginx/sites-available/personal-site > /dev/null <<'NGINX'
server {
    listen 80;
    listen [::]:80;
    server_name _;
    root /var/www/personal-site;
    index index.html;
    server_tokens off;
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml+rss image/svg+xml;
    location / {
        try_files $uri $uri/ $uri.html /404.html;
    }
    location ~* \.(woff2|svg|png|jpg|jpeg|gif|webp|ico)$ {
        expires 30d;
        add_header Cache-Control "public, max-age=2592000";
    }
}
NGINX
```

**成功标志**：

```bash
cat /etc/nginx/sites-available/personal-site
```

能完整看到上面那段配置。

### 2.4 启用站点 + 删默认欢迎页

```bash
# 启用我们的站点
sudo ln -s /etc/nginx/sites-available/personal-site /etc/nginx/sites-enabled/

# 删默认（不然访问 / 会优先匹配到 nginx 默认欢迎页）
sudo rm /etc/nginx/sites-enabled/default

# 校验配置 + 重载
sudo nginx -t
sudo systemctl reload nginx
```

**成功标志**：

- `nginx -t` 最后一行：`syntax is ok` / `test is successful`
- `reload` 没有任何报错

### 2.5 放行 ufw（如果有）

```bash
sudo ufw status
```

- 显示 `Status: active` → 执行：
  ```bash
  sudo ufw allow 80/tcp
  sudo ufw allow 22/tcp
  ```
- 显示 `Status: inactive` → 跳过这步

> **重要**：阿里云的安全组（阶段 0）才是关键，ufw 反而是次要的。

**阶段 2 全部完成后，留在 SSH 会话里，先不退出。**

---

## 阶段 3：上传 dist/（回到本地 PowerShell）

**切回 PowerShell**，跑部署脚本：

```powershell
.\deploy.ps1
```

`deploy.ps1` 干两件事：

1. `npm run build` 重新生成 `dist/`
2. 用 `scp` 把 `dist/*` 整个传到 `SERVER_USER@SERVER_IP:/var/www/personal-site/`

中途会问：

- 远端服务器 fingerprint → 输 `yes`
- 远端服务器密码 → 输密码

**成功标志**：

- 脚本末尾打印绿字：`==> 完成。访问 http://47.243.107.4 验证。`
- 中间 scp 阶段没有 `Permission denied` / `Connection timed out`

---

## 阶段 4：服务器上验证（回到 SSH）

```bash
ls /var/www/personal-site
```

应该看到：

```
404.html  _astro  about  blog  en  favicon.svg  index.html  og-image.png  projects  resume.pdf  robots.txt  rss.xml  sitemap-0.xml  sitemap-index.xml
```

测试本机回路：

```bash
curl -I http://127.0.0.1/
```

应返回 `HTTP/1.1 200 OK`，`Server: nginx`。

---

## 阶段 5：浏览器人工验收

依次访问以下 URL，每条都看一眼渲染是否正常：

| URL | 应该看到 |
| --- | --- |
| `http://47.243.107.4/` | 中文首页：史智坤 / C/C++ 开发 / 杭州 |
| `http://47.243.107.4/about/` | 关于我页：含手机、邮箱、教育 |
| `http://47.243.107.4/projects/ai-qa-system/` | 阿里云大模型答疑项目详情 |
| `http://47.243.107.4/en/` | 英文首页（点 Header 右上角的 EN 切） |
| `http://47.243.107.4/en/about/` | 英文 About |
| `http://47.243.107.4/blog/how-i-built-this-site/` | 示例博客 |
| `http://47.243.107.4/rss.xml` | `<rss version="2.0">` 开头 |
| `http://47.243.107.4/sitemap-index.xml` | `<sitemapindex>` 开头 |
| `http://47.243.107.4/xxx-not-found/` | 404 页面（不是 nginx 默认） |
| 切暗黑模式 | Header 右上角按钮，刷新后保持 |

---

## 常见问题排查

| 现象 | 大概率原因 | 怎么修 |
| --- | --- | --- |
| `scp` 阶段 `Connection timed out` | 安全组没放 22 / 防火墙挡 | 阶段 0 + 阶段 2.5 |
| `scp` 阶段 `Permission denied` | 远端目录所有者不对 | 阶段 2.2 的 `chown` 重新做 |
| 浏览器看到 `nginx 欢迎页` | 默认站点没删 | 阶段 2.4 的 `rm /etc/nginx/sites-enabled/default` |
| 浏览器看到 `403 Forbidden` | 目录权限 / 索引 | `chmod 755 /var/www/personal-site` |
| 浏览器看到 `502 Bad Gateway` | nginx 起不来 / 端口被占 | `sudo nginx -t`、`sudo ss -tlnp \| grep :80` |
| 切到 `/en/` 后样式丢了 | 几乎不会发生 | 截 HTML 头贴给我 |
| 看不到任何页面（连 502 都没有） | 安全组没放 80 | 回阶段 0 |

---

## 之后每次更新内容的部署

1. 改源码（Markdown / 组件 / 样式）
2. PowerShell 跑：
   ```powershell
   $env:SERVER_USER = "admin"
   $env:SERVER_IP   = "47.243.107.4"
   $env:REMOTE_DIR  = "/var/www/personal-site"
   .\deploy.ps1
   ```
3. 浏览器刷新（`Ctrl+Shift+R` 强刷绕过缓存）

部署脚本逻辑（`deploy.ps1`）：

```powershell
ssh -p 22 admin@47.243.107.4 "mkdir -p /var/www/personal-site"
ssh -p 22 admin@47.243.107.4 "rm -rf /var/www/personal-site/*"
scp -P 22 -r dist/* admin@47.243.107.4:/var/www/personal-site/
```

> 用 `rm -rf` 清空再 scp 的方式简单粗暴，等价于 rsync 的 `--delete`。如果以后 dist 里有非常多文件，可以换 `rsync`（Git Bash / WSL 用 `deploy.sh` 即可）。

---

## 后续优化（不在本次范围）

- [ ] 接 HTTPS：等有域名后用 `certbot --nginx`
- [ ] 接 CI/CD：推 `main` → GitHub Actions 自动构建并 `rsync` 到服务器
- [ ] 接访客统计：Cloudflare Analytics / Umami
- [ ] 备份 `dist/` 到 OSS：每次部署后增量同步