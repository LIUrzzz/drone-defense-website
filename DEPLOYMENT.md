# 🚀 天盾防务官网 - 免费部署指南

## 部署架构

```
用户访问流程：
域名 → DNS解析 → Vercel CDN (前端) → Railway (后端API)
                      ↓
              全球CDN加速 + HTTPS
```

## 📋 前置准备

1. ✅ GitHub 账号（用于代码托管和部署）
2. ✅ 域名（您已有）
3. ✅ 本地项目代码

---

## 第一步：上传代码到 GitHub

### 1.1 初始化 Git 仓库
```bash
cd ~/.openclaw/workspace/drone-defense-website

# 初始化 git
git init

# 添加 .gitignore
cat > .gitignore << 'EOF'
node_modules/
dist/
logs/
.env
.DS_Store
*.log
EOF

# 提交代码
git add .
git commit -m "初始提交：天盾防务官网"
```

### 1.2 创建 GitHub 仓库并推送
1. 访问 https://github.com/new
2. 创建新仓库：`drone-defense-website`（私有仓库即可）
3. 推送代码：
```bash
git remote add origin https://github.com/您的用户名/drone-defense-website.git
git branch -M main
git push -u origin main
```

---

## 第二步：部署后端到 Railway

### 2.1 注册 Railway
- 访问 https://railway.app
- 使用 GitHub 账号登录

### 2.2 创建项目
1. 点击 **"New Project"**
2. 选择 **"Deploy from GitHub repo"**
3. 选择 `drone-defense-website` 仓库
4. **重要**：在 "Root Directory" 选择 `backend`
5. 点击 "Deploy"

### 2.3 配置域名
1. 部署成功后，进入项目 Settings
2. 点击 "Generate Domain"
3. 获得地址如：`https://drone-defense-api-production-xxx.up.railway.app`
4. **记录这个地址**，后面配置 Vercel 需要用

### 2.4 添加环境变量（可选）
在 Variables 标签页添加：
- `FRONTEND_URL` = `https://您的域名.com`

---

## 第三步：部署前端到 Vercel

### 3.1 注册 Vercel
- 访问 https://vercel.com
- 使用 GitHub 账号登录

### 3.2 导入项目
1. 点击 **"Add New" → "Project"**
2. 选择 `drone-defense-website` 仓库
3. 配置项目：
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3.3 配置环境变量
在 Environment Variables 添加：
- `VITE_API_URL` = `https://您的Railway地址`

### 3.4 部署
点击 "Deploy"，等待构建完成

---

## 第四步：绑定自定义域名

### 4.1 在 Vercel 添加域名
1. 进入项目 Settings → Domains
2. 输入您的域名，如：`www.tiandun.com`
3. 选择推荐配置：
   - 主域名：`tiandun.com`
   - 跳转：`www.tiandun.com` → `tiandun.com`

### 4.2 配置 DNS 解析
根据 Vercel 提示，在您的域名服务商（阿里云/腾讯云/Cloudflare）配置 DNS：

**方式A：A记录（推荐）**
```
类型: A
主机: @
值: 76.76.21.21
```

**方式B：CNAME**
```
类型: CNAME
主机: www
值: cname.vercel-dns.com
```

### 4.3 等待生效
- DNS 解析通常需要 10分钟 - 48小时
- Vercel 会自动配置 SSL 证书

---

## 第五步：更新后端 CORS 配置

部署完成后，需要更新后端的 CORS 配置，允许您的域名访问：

编辑 `backend/src/server.js`：
```javascript
app.use(cors({
  origin: [
    'https://您的域名.com',
    'https://www.您的域名.com',
    'http://localhost:3000'  // 本地开发
  ]
}))
```

然后推送到 GitHub，Railway 会自动重新部署。

---

## 📊 部署检查清单

| 步骤 | 状态 | 说明 |
|------|------|------|
| GitHub 仓库创建 | ⬜ | |
| Railway 后端部署 | ⬜ | 获得 Railway API 地址 |
| Vercel 前端部署 | ⬜ | |
| 域名 DNS 配置 | ⬜ | |
| HTTPS 证书 | ⬜ | Vercel 自动配置 |
| CORS 配置更新 | ⬜ | |
| 最终测试 | ⬜ | 访问域名验证 |

---

## 🔧 常见问题

### Q: Railway 后端休眠怎么办？
Railway 免费版会在无请求一段时间后休眠。解决方案：
- 添加定期 ping（UptimeRobot 等免费服务）
- 或升级到付费计划

### Q: API 请求跨域错误？
确保后端 CORS 配置包含前端域名

### Q: 域名解析不生效？
- DNS 需要时间传播，最长48小时
- 使用 `nslookup 您的域名.com` 检查解析状态

---

## 💰 费用说明

| 服务 | 费用 | 说明 |
|------|------|------|
| Vercel | 免费 | Hobby 计划，无限带宽 |
| Railway | 免费$5额度/月 | 本项目轻量，足够使用 |
| 域名 | 已有 | 您已购买 |
| **总计** | **$0/月** | |

---

## 📞 需要帮助？

如果在部署过程中遇到问题，可以提供：
1. 具体错误截图
2. Railway/Vercel 日志
3. DNS 解析状态

我会协助您排查解决！