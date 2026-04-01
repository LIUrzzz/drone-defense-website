<template>
  <div class="products-page">
    <!-- 页面头部 -->
    <section class="pt-40 pb-16 bg-gradient-to-b from-primary/20 to-dark">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">产品中心</h1>
        <p class="text-gray-400 max-w-2xl mx-auto">
          覆盖侦测、识别、干扰、诱骗全链条，提供完整的无人机防御产品体系
        </p>
      </div>
    </section>

    <!-- 产品分类导航 -->
    <section class="py-8 bg-dark/50 border-b border-white/10 sticky top-36 z-40">
      <div class="container mx-auto px-6">
        <div class="flex flex-wrap justify-center gap-4">
          <button 
            v-for="cat in categories" 
            :key="cat.value"
            @click="activeCategory = cat.value"
            class="px-6 py-2 rounded-full transition"
            :class="activeCategory === cat.value ? 'bg-primary text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- 产品列表 -->
    <section class="py-16 bg-dark">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatedSection 
            v-for="product in filteredProducts" 
            :key="product.id"
            animation="fadeInUp"
          >
            <ProductCard 
              :title="product.title"
              :description="product.description"
              :image="product.image"
              :category="product.categoryName"
              :tags="product.tags"
              :link="`/products/${product.id}`"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AnimatedSection from '@/components/AnimatedSection.vue'
import ProductCard from '@/components/ProductCard.vue'

const categories = [
  { label: '全部产品', value: 'all' },
  { label: '侦测系统', value: 'detection' },
  { label: '干扰设备', value: 'jammer' },
  { label: '诱骗系统', value: 'spoofing' },
  { label: '综合平台', value: 'platform' }
]

const activeCategory = ref('all')

const products = [
  {
    id: 'radar-20',
    title: 'TDR-20相控阵雷达',
    description: '采用先进相控阵技术，探测距离20km，可同时跟踪200个目标',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80',
    category: 'detection',
    categoryName: '侦测系统',
    tags: ['20km探测', '相控阵']
  },
  {
    id: 'optical-300',
    title: 'TDO-300光电侦测系统',
    description: '高清可见光+红外热成像双光融合，自动识别跟踪，识别距离5km',
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&q=80',
    category: 'detection',
    categoryName: '侦测系统',
    tags: ['双光融合', '5km识别']
  },
  {
    id: 'jammer-handheld',
    title: 'TDJ-100便携式干扰枪',
    description: '手持式设计，有效干扰距离2km，支持多频段同时干扰',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&q=80',
    category: 'jammer',
    categoryName: '干扰设备',
    tags: ['便携式', '2km干扰']
  },
  {
    id: 'jammer-fixed',
    title: 'TDJ-500固定式干扰站',
    description: '大功率干扰设备，干扰距离5km，支持全向和定向两种工作模式',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80',
    category: 'jammer',
    categoryName: '干扰设备',
    tags: ['固定式', '5km干扰']
  },
  {
    id: 'spoofing-gnss',
    title: 'TDS-100导航诱骗系统',
    description: 'GNSS信号模拟与诱骗，可诱导无人机降落至指定区域',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    category: 'spoofing',
    categoryName: '诱骗系统',
    tags: ['GNSS诱骗', '可编程']
  },
  {
    id: 'platform-integrated',
    title: 'TDP-1000综合管控平台',
    description: '集侦测、识别、干扰、诱骗于一体，支持多设备协同作战',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    category: 'platform',
    categoryName: '综合平台',
    tags: ['一体化', '智能联动']
  }
]

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return products
  return products.filter(p => p.category === activeCategory.value)
})
</script>