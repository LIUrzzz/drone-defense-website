<template>
  <div class="home-page">
    <!-- Hero Banner 轮播 -->
    <HeroBanner />

    <!-- 关于我们 -->
    <section class="section py-20 bg-dark relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      <div class="container mx-auto px-6 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection animation="fadeInLeft">
            <div>
              <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
                守护<span class="text-gradient">低空安全</span>，<br />铸就防御坚盾
              </h2>
              <p class="text-gray-400 leading-relaxed mb-6">
                天盾防务专注于低空安全领域，是国内领先的无人机反制系统解决方案提供商。
                公司集研发、生产、销售、服务于一体，为机场、政府、能源、军事等关键基础设施
                提供全方位的低空安全防护解决方案。
              </p>
              <div class="grid grid-cols-2 gap-6 mb-8">
                <div class="text-center p-4 glass rounded-lg">
                  <div class="text-4xl font-bold text-primary mb-2">200+</div>
                  <div class="text-gray-400 text-sm">服务案例</div>
                </div>
                <div class="text-center p-4 glass rounded-lg">
                  <div class="text-4xl font-bold text-primary mb-2">10000+</div>
                  <div class="text-gray-400 text-sm">拦截架次</div>
                </div>
                <div class="text-center p-4 glass rounded-lg">
                  <div class="text-4xl font-bold text-primary mb-2">50+</div>
                  <div class="text-gray-400 text-sm">专利技术</div>
                </div>
                <div class="text-center p-4 glass rounded-lg">
                  <div class="text-4xl font-bold text-primary mb-2">15年</div>
                  <div class="text-gray-400 text-sm">行业经验</div>
                </div>
              </div>
              <router-link to="/about" class="inline-flex items-center text-primary hover:text-blue-400 transition">
                了解更多关于我们
                <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </router-link>
            </div>
          </AnimatedSection>
          <AnimatedSection animation="fadeInRight" :delay="200">
            <div class="relative">
              <img 
                src="https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&q=80"
                alt="无人机防御系统"
                class="rounded-xl shadow-2xl"
              />
              <div class="absolute -bottom-6 -left-6 glass p-4 rounded-lg">
                <div class="flex items-center space-x-3">
                  <div class="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-semibold">权威认证</div>
                    <div class="text-gray-400 text-sm">公安部检测合格</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <!-- 核心产品 -->
    <section class="section py-20 bg-dark/50">
      <div class="container mx-auto px-6">
        <AnimatedSection animation="fadeInUp" class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">核心产品</h2>
          <p class="text-gray-400 max-w-2xl mx-auto">
            覆盖侦测、识别、干扰、诱骗全链条，提供完整的无人机防御解决方案
          </p>
        </AnimatedSection>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatedSection v-for="(product, index) in products" :key="product.title" :animation="'fadeInUp'" :delay="index * 100">
            <FeatureCard 
              :title="product.title"
              :description="product.description"
              :icon-bg-class="product.iconBg"
            >
              <template #icon>
                <component :is="product.icon" class="w-7 h-7" :class="product.iconClass" />
              </template>
            </FeatureCard>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <!-- 解决方案 -->
    <section class="section py-20 bg-gradient-to-b from-dark to-dark/80">
      <div class="container mx-auto px-6">
        <AnimatedSection animation="fadeInUp" class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">解决方案</h2>
          <p class="text-gray-400 max-w-2xl mx-auto">
            针对不同场景提供定制化解决方案，满足多样化安全需求
          </p>
        </AnimatedSection>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatedSection 
            v-for="(solution, index) in solutions" 
            :key="solution.title" 
            animation="fadeInUp" 
            :delay="index * 100"
          >
            <div class="solution-card glass rounded-xl overflow-hidden group cursor-pointer">
              <div class="relative h-48 overflow-hidden">
                <img 
                  :src="solution.image" 
                  :alt="solution.title"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                  {{ solution.title }}
                </h3>
                <p class="text-gray-400 text-sm mb-4">{{ solution.description }}</p>
                <router-link :to="solution.link" class="inline-flex items-center text-primary text-sm hover:text-blue-400 transition">
                  查看详情
                  <svg class="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </router-link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <!-- 新闻动态 -->
    <section class="section py-20 bg-dark">
      <div class="container mx-auto px-6">
        <AnimatedSection animation="fadeInUp" class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-white mb-2">新闻动态</h2>
            <p class="text-gray-400">了解天盾防务最新资讯</p>
          </div>
          <router-link to="/news" class="mt-4 md:mt-0 px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition">
            查看更多
          </router-link>
        </AnimatedSection>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatedSection 
            v-for="(news, index) in newsList" 
            :key="news.id" 
            animation="fadeInUp" 
            :delay="index * 100"
          >
            <div class="news-card glass rounded-xl overflow-hidden group cursor-pointer">
              <div class="relative h-48 overflow-hidden">
                <img 
                  :src="news.image" 
                  :alt="news.title"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div class="p-5">
                <div class="flex items-center text-sm text-gray-500 mb-3">
                  <span>{{ news.category }}</span>
                  <span class="mx-2">|</span>
                  <span>{{ news.date }}</span>
                </div>
                <h3 class="text-lg font-semibold text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {{ news.title }}
                </h3>
                <p class="text-gray-400 text-sm line-clamp-2">{{ news.summary }}</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <!-- 合作伙伴 -->
    <section class="section py-20 bg-dark/50">
      <div class="container mx-auto px-6">
        <AnimatedSection animation="fadeInUp" class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">合作伙伴</h2>
          <p class="text-gray-400">携手共建低空安全生态</p>
        </AnimatedSection>

        <AnimatedSection animation="fadeInUp" :delay="200">
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            <div v-for="partner in partners" :key="partner" class="glass rounded-lg p-6 flex items-center justify-center h-24 hover:glow transition">
              <span class="text-gray-400 font-medium">{{ partner }}</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    <!-- 联系我们 CTA -->
    <section class="section py-20 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20">
      <div class="container mx-auto px-6 text-center">
        <AnimatedSection animation="fadeInUp">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">需要我们的帮助？</h2>
          <p class="text-gray-400 max-w-2xl mx-auto mb-8">
            如果您有任何关于无人机反制系统的需求或问题，欢迎随时联系我们，
            我们的专业团队将为您提供最优质的解决方案。
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <router-link to="/contact" class="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-medium transition transform hover:scale-105">
              立即咨询
            </router-link>
            <a href="tel:400-888-9999" class="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition border border-white/20">
              400-888-9999
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
</template>

<script setup>
import { h } from 'vue'
import HeroBanner from '@/components/HeroBanner.vue'
import AnimatedSection from '@/components/AnimatedSection.vue'
import FeatureCard from '@/components/FeatureCard.vue'

// 产品数据
const products = [
  {
    title: '雷达侦测系统',
    description: '采用相控阵雷达技术，实现全天候、全天时无人机探测，探测距离可达20km',
    iconBg: 'bg-blue-500/20',
    iconClass: 'text-blue-400'
  },
  {
    title: '光电识别系统',
    description: '高清可见光+红外热成像双光融合，实现目标自动识别与跟踪',
    iconBg: 'bg-green-500/20',
    iconClass: 'text-green-400'
  },
  {
    title: '干扰压制设备',
    description: '多频段干扰信号发射，精准压制无人机通信链路，实现安全迫降',
    iconBg: 'bg-red-500/20',
    iconClass: 'text-red-400'
  },
  {
    title: '诱骗导航系统',
    description: 'GNSS信号模拟与诱骗，诱导无人机安全降落至指定区域',
    iconBg: 'bg-purple-500/20',
    iconClass: 'text-purple-400'
  }
]

// 解决方案数据
const solutions = [
  {
    title: '机场防护方案',
    description: '为机场提供全方位低空安全防护，保障航空器起降安全',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80',
    link: '/solutions?cat=airport'
  },
  {
    title: '政府机构方案',
    description: '为政府大楼、重要会议场所提供低空安全保障',
    image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?w=600&q=80',
    link: '/solutions?cat=government'
  },
  {
    title: '能源设施方案',
    description: '为核电站、油气管线等能源基础设施提供低空防护',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80',
    link: '/solutions?cat=energy'
  },
  {
    title: '大型活动方案',
    description: '为体育赛事、演唱会等大型活动提供临时性低空安全保护',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    link: '/solutions?cat=event'
  },
  {
    title: '边境防御方案',
    description: '为边境线提供大范围无人机侦测与拦截能力',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&q=80',
    link: '/solutions?cat=border'
  },
  {
    title: '军事基地方案',
    description: '为军事基地提供高等级低空安全防护系统',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80',
    link: '/solutions?cat=military'
  }
]

// 新闻数据
const newsList = [
  {
    id: 1,
    title: '天盾防务成功中标某国际机场无人机防御项目',
    summary: '近日，天盾防务成功中标某国际机场低空安全防护项目，将为该机场提供全套无人机反制解决方案...',
    category: '公司动态',
    date: '2024-03-15',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80'
  },
  {
    id: 2,
    title: '新一代便携式干扰设备通过公安部检测认证',
    summary: '公司自主研发的新一代便携式无人机干扰设备顺利通过公安部安全与警用电子产品质量检测中心检测...',
    category: '产品资讯',
    date: '2024-03-10',
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=400&q=80'
  },
  {
    id: 3,
    title: '2024中国低空安全论坛在北京成功举办',
    summary: '3月8日，由中国安防协会主办的2024中国低空安全论坛在北京成功举办，天盾防务作为特邀嘉宾出席...',
    category: '行业资讯',
    date: '2024-03-08',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80'
  }
]

// 合作伙伴
const partners = [
  '中国民航', '公安部', '军方单位', '中石化', '国家电网', '中国移动'
]
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>