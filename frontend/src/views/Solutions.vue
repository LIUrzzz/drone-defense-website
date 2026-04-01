<template>
  <div class="solutions-page">
    <!-- 页面头部 -->
    <section class="pt-40 pb-16 bg-gradient-to-b from-primary/20 to-dark">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">解决方案</h1>
        <p class="text-gray-400 max-w-2xl mx-auto">
          针对不同应用场景提供定制化无人机防御解决方案
        </p>
      </div>
    </section>

    <!-- 解决方案列表 -->
    <section class="py-16 bg-dark">
      <div class="container mx-auto px-6">
        <div class="space-y-16">
          <AnimatedSection 
            v-for="(solution, index) in solutions" 
            :key="solution.id"
            :animation="index % 2 === 0 ? 'fadeInLeft' : 'fadeInRight'"
          >
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" :class="{ 'lg:flex-row-reverse': index % 2 === 1 }">
              <div :class="{ 'lg:order-2': index % 2 === 1 }">
                <img 
                  :src="solution.image" 
                  :alt="solution.title"
                  class="rounded-xl shadow-2xl w-full"
                />
              </div>
              <div :class="{ 'lg:order-1': index % 2 === 1 }">
                <span class="text-primary text-sm font-medium mb-2 block">{{ solution.subtitle }}</span>
                <h2 class="text-3xl font-bold text-white mb-4">{{ solution.title }}</h2>
                <p class="text-gray-400 mb-6 leading-relaxed">{{ solution.description }}</p>
                <ul class="space-y-3 mb-8">
                  <li v-for="feature in solution.features" :key="feature" class="flex items-center text-gray-300">
                    <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    {{ feature }}
                  </li>
                </ul>
                <router-link :to="`/contact?solution=${solution.id}`" class="px-6 py-3 bg-primary hover:bg-blue-600 text-white rounded-lg transition">
                  获取方案
                </router-link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import AnimatedSection from '@/components/AnimatedSection.vue'

const solutions = [
  {
    id: 'airport',
    title: '机场防护解决方案',
    subtitle: 'Airport Protection',
    description: '为机场提供全方位低空安全防护，保障航空器起降安全。采用雷达+光电+无线电监测多手段融合，实现对机场周边空域的全面监控。',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    features: [
      '探测距离覆盖20km',
      '全天候24小时监控',
      '与机场空管系统联动',
      '符合民航局相关标准'
    ]
  },
  {
    id: 'government',
    title: '政府机构解决方案',
    subtitle: 'Government Protection',
    description: '为政府大楼、重要会议场所提供低空安全保障。系统可快速部署，支持移动式和固定式两种形态。',
    image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?w=800&q=80',
    features: [
      '快速部署，30分钟内完成',
      '隐蔽式设计，不影响城市景观',
      '与安保系统无缝对接',
      '支持大型活动临时部署'
    ]
  },
  {
    id: 'energy',
    title: '能源设施解决方案',
    subtitle: 'Energy Facility Protection',
    description: '为核电站、油气管线等能源基础设施提供低空防护。系统具备防爆认证，可在危险环境中安全运行。',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
    features: [
      '防爆认证，适用于危险环境',
      '大范围覆盖，保护半径可达10km',
      '与厂区安防系统集成',
      '支持无人值守自动运行'
    ]
  },
  {
    id: 'event',
    title: '大型活动解决方案',
    subtitle: 'Event Security',
    description: '为体育赛事、演唱会等大型活动提供临时性低空安全保护。设备便携，可快速部署和撤离。',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    features: [
      '便携式设计，单人可搬运',
      '快速部署，10分钟内启动',
      '支持多设备组网协同',
      '活动结束后快速撤离'
    ]
  }
]
</script>