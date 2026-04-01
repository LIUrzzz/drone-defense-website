import express from 'express'

const router = express.Router()

const cases = [
  { id: 1, title: '北京大兴国际机场', category: '机场案例', summary: '为大兴机场提供全方位低空安全防护系统，覆盖机场周边20km空域', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80', tags: ['探测距离20km', '24小时监控'], details: '项目采用TDP-1000综合管控平台为核心，配合TDR-20相控阵雷达2套、TDO-300光电侦测系统4套、TDJ-500固定式干扰站8套。系统覆盖机场周边20km空域，实现全天候24小时监控。自投入使用以来，已成功拦截非法无人机超过500架次。' },
  { id: 2, title: '某省政府大楼', category: '政府案例', summary: '为省政府大楼及周边区域提供低空安全防护，保障重要会议安全', image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?w=600&q=80', tags: ['隐蔽部署', '快速响应'], details: '项目采用隐蔽式部署方案，不影响城市景观。系统配备TDJ-100便携式干扰枪和TDO-300光电侦测系统，可在重要会议期间快速部署。响应时间小于30秒，有效保护了省级重要会议的安全。' },
  { id: 3, title: '中石化某炼油厂', category: '能源案例', summary: '为炼油厂提供防爆型无人机防御系统，保护关键设施安全', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80', tags: ['防爆认证', '无人值守'], details: '项目采用防爆认证版本的TDR-20雷达和TDJ-500干扰站，所有设备均通过防爆认证。系统支持无人值守自动运行，保护炼油厂核心设施安全，探测半径达10km。' }
]

router.get('/', (req, res) => {
  const { cat } = req.query
  if (cat) {
    return res.json(cases.filter(c => c.category.includes(cat)))
  }
  res.json(cases)
})

router.get('/:id', (req, res) => {
  const caseItem = cases.find(c => c.id === parseInt(req.params.id))
  if (!caseItem) return res.status(404).json({ error: 'Case not found' })
  res.json(caseItem)
})

export default router