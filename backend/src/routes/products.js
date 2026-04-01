import express from 'express'

const router = express.Router()

const products = [
  { id: 'radar-20', title: 'TDR-20相控阵雷达', category: 'detection', categoryName: '侦测系统', description: '采用先进相控阵技术，探测距离20km，可同时跟踪200个目标', tags: ['20km探测', '相控阵'], image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80', specs: { detectionRange: '20km', trackingTargets: '200', frequencyBand: 'X波段', powerConsumption: '500W' } },
  { id: 'optical-300', title: 'TDO-300光电侦测系统', category: 'detection', categoryName: '侦测系统', description: '高清可见光+红外热成像双光融合，自动识别跟踪，识别距离5km', tags: ['双光融合', '5km识别'], image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&q=80', specs: { identificationRange: '5km', sensorType: '可见光+红外', resolution: '4K', weight: '15kg' } },
  { id: 'jammer-handheld', title: 'TDJ-100便携式干扰枪', category: 'jammer', categoryName: '干扰设备', description: '手持式设计，有效干扰距离2km，支持多频段同时干扰', tags: ['便携式', '2km干扰'], image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&q=80', specs: { jammingRange: '2km', frequencyBands: 'GPS/WiFi/4G/5G', batteryLife: '2小时', weight: '3kg' } },
  { id: 'jammer-fixed', title: 'TDJ-500固定式干扰站', category: 'jammer', categoryName: '干扰设备', description: '大功率干扰设备，干扰距离5km，支持全向和定向两种工作模式', tags: ['固定式', '5km干扰'], image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80', specs: { jammingRange: '5km', workingMode: '全向/定向', powerOutput: '100W', installationType: '固定式' } },
  { id: 'spoofing-gnss', title: 'TDS-100导航诱骗系统', category: 'spoofing', categoryName: '诱骗系统', description: 'GNSS信号模拟与诱骗，可诱导无人机降落至指定区域', tags: ['GNSS诱骗', '可编程'], image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80', specs: { gnssSupport: 'GPS/北斗/GLONASS', spoofingRadius: '5km', programmingCapability: '可编程降落点', powerConsumption: '200W' } },
  { id: 'platform-integrated', title: 'TDP-1000综合管控平台', category: 'platform', categoryName: '综合平台', description: '集侦测、识别、干扰、诱骗于一体，支持多设备协同作战', tags: ['一体化', '智能联动'], image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', specs: { deviceSupport: '雷达/光电/干扰/诱骗', displayScreen: '55寸LCD', networkProtocol: 'TCP/IP', aiCapability: 'AI目标识别' } }
]

router.get('/', (req, res) => {
  const { cat } = req.query
  if (cat && cat !== 'all') {
    return res.json(products.filter(p => p.category === cat))
  }
  res.json(products)
})

router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id)
  if (!product) return res.status(404).json({ error: 'Product not found' })
  res.json(product)
})

export default router