import express from 'express'

const router = express.Router()

const solutions = [
  { id: 'airport', title: '机场防护解决方案', subtitle: 'Airport Protection', description: '为机场提供全方位低空安全防护，保障航空器起降安全。采用雷达+光电+无线电监测多手段融合，实现对机场周边空域的全面监控。', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80', features: ['探测距离覆盖20km', '全天候24小时监控', '与机场空管系统联动', '符合民航局相关标准'], equipment: ['TDR-20相控阵雷达', 'TDO-300光电侦测系统', 'TDJ-500固定式干扰站', 'TDP-1000综合管控平台'] },
  { id: 'government', title: '政府机构解决方案', subtitle: 'Government Protection', description: '为政府大楼、重要会议场所提供低空安全保障。系统可快速部署，支持移动式和固定式两种形态。', image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?w=800&q=80', features: ['快速部署，30分钟内完成', '隐蔽式设计，不影响城市景观', '与安保系统无缝对接', '支持大型活动临时部署'], equipment: ['TDO-300光电侦测系统', 'TDJ-100便携式干扰枪', 'TDS-100导航诱骗系统'] },
  { id: 'energy', title: '能源设施解决方案', subtitle: 'Energy Facility Protection', description: '为核电站、油气管线等能源基础设施提供低空防护。系统具备防爆认证，可在危险环境中安全运行。', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80', features: ['防爆认证，适用于危险环境', '大范围覆盖，保护半径可达10km', '与厂区安防系统集成', '支持无人值守自动运行'], equipment: ['TDR-20防爆版雷达', 'TDJ-500防爆版干扰站', 'TDP-1000综合管控平台'] },
  { id: 'event', title: '大型活动解决方案', subtitle: 'Event Security', description: '为体育赛事、演唱会等大型活动提供临时性低空安全保护。设备便携，可快速部署和撤离。', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', features: ['便携式设计，单人可搬运', '快速部署，10分钟内启动', '支持多设备组网协同', '活动结束后快速撤离'], equipment: ['TDJ-100便携式干扰枪', 'TDO-300移动版光电系统', '便携式管控终端'] }
]

router.get('/', (req, res) => {
  res.json(solutions)
})

router.get('/:id', (req, res) => {
  const solution = solutions.find(s => s.id === req.params.id)
  if (!solution) return res.status(404).json({ error: 'Solution not found' })
  res.json(solution)
})

export default router