<template>
  <div class="news-page">
    <section class="pt-40 pb-16 bg-gradient-to-b from-primary/20 to-dark">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">新闻中心</h1>
        <p class="text-gray-400 max-w-2xl mx-auto">了解天盾防务最新动态和行业资讯</p>
      </div>
    </section>

    <section class="py-16 bg-dark">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatedSection v-for="news in newsList" :key="news.id" animation="fadeInUp">
            <div class="news-card glass rounded-xl overflow-hidden group cursor-pointer">
              <div class="relative h-48 overflow-hidden">
                <img :src="news.image" :alt="news.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
              </div>
              <div class="p-5">
                <div class="flex items-center text-sm text-gray-500 mb-3">
                  <span>{{ news.category }}</span>
                  <span class="mx-2">|</span>
                  <span>{{ news.date }}</span>
                </div>
                <h3 class="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">{{ news.title }}</h3>
                <p class="text-gray-400 text-sm line-clamp-2">{{ news.summary }}</p>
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

const newsList = [
  { id: 1, title: '天盾防务成功中标某国际机场无人机防御项目', summary: '近日，天盾防务成功中标某国际机场低空安全防护项目，将为该机场提供全套无人机反制解决方案...', category: '公司动态', date: '2024-03-15', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80' },
  { id: 2, title: '新一代便携式干扰设备通过公安部检测认证', summary: '公司自主研发的新一代便携式无人机干扰设备顺利通过公安部安全与警用电子产品质量检测中心检测...', category: '产品资讯', date: '2024-03-10', image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=400&q=80' },
  { id: 3, title: '2024中国低空安全论坛在北京成功举办', summary: '3月8日，由中国安防协会主办的2024中国低空安全论坛在北京成功举办，天盾防务作为特邀嘉宾出席...', category: '行业资讯', date: '2024-03-08', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80' }
]
</script>

<style scoped>
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>