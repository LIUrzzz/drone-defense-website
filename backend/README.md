# 天盾防务官网后端 - Railway 部署指南

## 快速部署到 Railway

### 1. 注册 Railway
访问 https://railway.app 使用 GitHub 账号登录

### 2. 创建新项目
1. 点击 "New Project"
2. 选择 "Deploy from GitHub repo"
3. 授权并选择 `drone-defense-website` 仓库
4. 选择 `backend` 目录作为 Root Directory

### 3. 配置环境变量（如需要）
在 Railway 项目设置中添加：
- `PORT` - 自动设置，无需手动配置
- `FRONTEND_URL` - 您的 Vercel 前端地址（用于 CORS）

### 4. 获取部署地址
Railway 会自动分配一个地址如：
`https://drone-defense-api-production-xxx.up.railway.app`

### 注意事项
- Railway 免费额度：$5/月
- 本项目轻量级，完全够用
- 休眠机制：一段时间无请求会休眠，首次访问会冷启动（约5-10秒）