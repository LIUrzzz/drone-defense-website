import express from 'express'

const router = express.Router()

const news = [
  { id: 1, title: '天盾防务成功中标某国际机场无人机防御项目', summary: '近日，天盾防务成功中标某国际机场低空安全防护项目，将为该机场提供全套无人机反制解决方案...', category: '公司动态', date: '2024-03-15', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80', content: '近日，天盾防务成功中标某国际机场低空安全防护项目，合同金额超过2000万元。该项目将采用公司最新的TDP-1000综合管控平台，配合TDR-20相控阵雷达、TDO-300光电侦测系统等核心设备，为机场提供全方位的低空安全防护能力。项目预计于2024年第二季度完成交付并投入使用。' },
  { id: 2, title: '新一代便携式干扰设备通过公安部检测认证', summary: '公司自主研发的新一代便携式无人机干扰设备顺利通过公安部安全与警用电子产品质量检测中心检测...', category: '产品资讯', date: '2024-03-10', image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=400&q=80', content: '公司自主研发的TDJ-100便携式干扰枪顺利通过公安部安全与警用电子产品质量检测中心检测，获得《警用电子产品检测合格证》。该产品采用先进的数字信号处理技术，支持多频段同时干扰，有效干扰距离达2公里，是市场上同类产品中性能最优的产品之一。' },
  { id: 3, title: '2024中国低空安全论坛在北京成功举办', summary: '3月8日，由中国安防协会主办的2024中国低空安全论坛在北京成功举办，天盾防务作为特邀嘉宾出席...', category: '行业资讯', date: '2024-03-08', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80', content: '3月8日，由中国安防协会主办的2024中国低空安全论坛在北京成功举办。天盾防务作为行业内领先的解决方案提供商，受邀出席论坛并发表主题演讲。公司技术总监在演讲中分享了无人机反制技术发展趋势，以及天盾防务在机场防护领域的成功经验。' },
  { id: 4, title: '天盾防务参展深圳安博会', summary: '第十八届中国国际社会公共安全博览会将在深圳会展中心举办，天盾防务将携最新产品参展...', category: '公司动态', date: '2024-02-28', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80', content: '第十八届中国国际社会公共安全博览会将于2024年4月在深圳会展中心举办。天盾防务将携最新的无人机反制系统产品线参展，包括新发布的TDR-30相控阵雷达和TDP-2000综合管控平台。欢迎各界朋友莅临参观指导。' }
]

router.get('/', (req, res) => {
  const { cat, limit } = req.query
  let result = news
  if (cat) result = result.filter(n => n.category === cat)
  if (limit) result = result.slice(0, parseInt(limit))
  res.json(result)
})

router.get('/:id', (req, res) => {
  const article = news.find(n => n.id === parseInt(req.params.id))
  if (!article) return res.status(404).json({ error: 'Article not found' })
  res.json(article)
})

export default router