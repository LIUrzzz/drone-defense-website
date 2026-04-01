import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import { productRoutes, newsRoutes, contactRoutes, caseRoutes, solutionRoutes } from './routes/index.js'

const app = express()
const PORT = process.env.PORT || 5050

// 中间件
app.use(helmet())
app.use(cors())
app.use(compression())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 速率限制
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})
app.use('/api/', limiter)

// 路由
app.use('/api/products', productRoutes)
app.use('/api/news', newsRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/cases', caseRoutes)
app.use('/api/solutions', solutionRoutes)

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})