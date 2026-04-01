# 天盾防务官网 - 无人机反制企业网站

## 项目概述

这是一个基于现代技术栈搭建的无人机反制企业官网，包含完整的前后端实现。

### 技术栈

| 组件 | 技术 |
|------|------|
| **前端框架** | Vue 3 + Vite |
| **样式框架** | TailwindCSS |
| **轮播组件** | Swiper.js |
| **动画效果** | WOW.js + Animate.css |
| **全屏滚动** | 自研 FullpageScroll 组件 |
| **后端框架** | Node.js + Express |
| **API设计** | RESTful API |

---

## 项目结构

```
drone-defense-website/
├── frontend/                    # 前端项目
│   ├── src/
│   │   ├── components/          # 组件
│   │   │   ├── Header.vue       # 导航栏（含下拉菜单）
│   │   │   ├── Footer.vue       # 页脚
│   │   │   ├── HeroBanner.vue   # 首页轮播Banner
│   │   │   ├── FullpageScroll.vue # 全屏滚动容器
│   │   │   ├── SectionItem.vue  # 全屏滚动区块
│   │   │   ├── AnimatedSection.vue # 滚动动画组件
│   │   │   ├── FeatureCard.vue  # 特性卡片
│   │   │   └── ProductCard.vue  # 产品卡片
│   │   ├── views/               # 页面视图
│   │   │   ├── Home.vue         # 首页
│   │   │   ├── Products.vue     # 产品中心
│   │   │   ├── Solutions.vue    # 解决方案
│   │   │   ├── Cases.vue        # 成功案例
│   │   │   ├── News.vue         # 新闻中心
│   │   │   ├── About.vue        # 关于我们
│   │   │   └── Contact.vue      # 联系我们
│   │   ├── router/              # 路由配置
│   │   ├── assets/              # 静态资源
│   │   ├── App.vue              # 主应用组件
│   │   └── main.js              # 入口文件
│   ├── public/                  # 公共资源
│   ├── index.html               # HTML入口
│   ├── vite.config.js           # Vite配置
│   ├── tailwind.config.js       # Tailwind配置
│   └── package.json             # 依赖配置
│
├── backend/                     # 后端项目
│   ├── src/
│   │   ├── server.js            # 服务入口
│   │   └── routes/              # API路由
│   │   │   ├── products.js      # 产品API
│   │   │   ├── news.js          # 新闻API
│   │   │   ├── cases.js         # 案例 API
│   │   │   ├── solutions.js     # 解决方案API
│   │   │   └── contact.js       # 联系表单API
│   └── package.json             # 依赖配置
│
├── logs/                        # 日志目录
├── run.sh                       # 启动脚本
└── README.md                    # 项目文档
```

---

## 功能实现

### 前端功能

| 功能 | 实现方式 |
|------|----------|
| **轮播组件** | Swiper.js + 淡入淡出效果 + 自动播放 + 分页导航 |
| **动画库** | WOW.js + Animate.css + Intersection Observer |
| **全屏滚动** | 自研组件 + 滚动事件监听 + 平滑滚动 |
| **交互效果** | CSS hover + transition + transform |
| **下拉菜单** | Vue v-if + CSS transition + mouseenter/mouseleave |
| **响应式设计** | TailwindCSS + 移动端适配 |

### 后端API

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/health` | GET | 健康检查 |
| `/api/products` | GET | 产品列表 |
| `/api/products/:id` | GET | 产品详情 |
| `/api/news` | GET | 新闻列表 |
| `/api/news/:id` | GET | 新闻详情 |
| `/api/cases` | GET | 案例列表 |
| `/api/solutions` | GET | 解决方案列表 |
| `/api/contact` | POST | 提交咨询表单 |

---

## 启动方式

```bash
# 进入项目目录
cd ~/.openclaw/workspace/drone-defense-website

# 启动服务
./run.sh start

# 查看状态
./run.sh status

# 查看日志
./run.sh logs

# 停止服务
./run.sh stop

# 重启服务
./run.sh restart
```

---

## 访问地址

- **前端**: http://localhost:3000
- **后端**: http://localhost:5050

---

## 页面说明

### 首页 (Home)
- Hero Banner 轮播展示核心卖点
- 关于我们简介 + 数据展示
- 核心产品展示
- 解决方案列表
- 新闻动态
- 合作伙伴展示
- 联系我们CTA

### 产品中心 (Products)
- 分类筛选导航
- 产品卡片列表
- 产品详情链接

### 解决方案 (Solutions)
- 左右交替布局
- 功能特性列表
- 获取方案按钮

### 成功案例 (Cases)
- 案例卡片展示
- 分类标签

### 新闻中心 (News)
- 新闻列表
- 分类筛选

### 关于我们 (About)
- 公司简介
- 数据统计展示

### 联系我们 (Contact)
- 咨询表单
- 联系方式展示
- 工作时间说明

---

## UI设计参考

设计参考了三旺通信官网的风格：
- 深色科技风格背景
- 玻璃拟态效果（Glass Morphism）
- 蓝色主色调（Primary Color: #1a5fb4）
- 渐变效果和发光效果
- 卡片式内容展示
- 响应式导航栏

---

## 后续扩展建议

1. **数据库集成**: 添加MongoDB/PostgreSQL存储数据
2. **用户认证**: JWT认证系统
3. **后台管理**: 添加内容管理后台
4. **多语言支持**: i18n国际化
5. **SEO优化**: 添加更多Meta标签和结构化数据
6. **部署优化**: Docker容器化 + Nginx反向代理

---

*创建日期: 2026-03-31*
*创建工具: OpenClaw*