<template>
  <div class="cases-page">
    <section class="pt-40 pb-16 bg-gradient-to-b from-primary/20 to-dark">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">成功案例</h1>
        <p class="text-gray-400 max-w-2xl mx-auto">
          已服务全国200+机场及重点设施，积累了丰富的项目实施经验
        </p>
      </div>
    </section>

    <section class="py-16 bg-dark">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatedSection v-for="caseItem in cases" :key="caseItem.id" animation="fadeInUp">
            <div class="case-card glass rounded-xl overflow-hidden group cursor-pointer">
              <div class="relative h-48 overflow-hidden">
                <img :src="caseItem.image" :alt="caseItem.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                <div class="absolute top-4 left-4">
                  <span class="px-3 py-1 bg-primary/80 text-white text-xs rounded-full">{{ caseItem.category }}</span>
                </div>
              </div>
              <div class="p-5">
                <h3 class="text-lg font-semibold text-white mb-2">{{ caseItem.title }}</h3>
                <p class="text-gray-400 text-sm mb-4">{{ caseItem.summary }}</p>
                <div class="flex flex-wrap gap-2 text-xs">
                  <span v-for="tag in caseItem.tags" :key="tag" class="px-2 py-1 bg-white/5 rounded text-gray-500">{{ tag }}</span>
                </div>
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

const cases = [
  { id: 1, title: '北京大兴国际机场', category: '机场案例', summary: '为大兴机场提供全方位低空安全防护系统，覆盖机场周边20km空域', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80', tags: ['探测距离20km', '24小时监控'] },
  { id: 2, title: '某省政府大楼', category: '政府案例', summary: '为省政府大楼及周边区域提供低空安全防护，保障重要会议安全', image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?w=600&q=80', tags: ['隐蔽部署', '快速响应'] },
  { id: 3, title: '中石化某炼油厂', category: '能源案例', summary: '为炼油厂提供防爆型无人机防御系统，保护关键设施安全', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80', tags: ['防爆认证', '无人值守'] }
]
</script>