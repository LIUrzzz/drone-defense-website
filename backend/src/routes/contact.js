import express from 'express'

const router = express.Router()

router.post('/', (req, res) => {
  const { name, phone, email, company, message } = req.body
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  console.log('Contact form submitted:', { name, phone, email, company, message })
  res.json({ success: true, message: '咨询已提交，我们会尽快联系您' })
})

export default router