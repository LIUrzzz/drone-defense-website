<template>
  <div class="hero-banner relative h-screen overflow-hidden">
    <!-- Swiper -->
    <swiper
      :modules="modules"
      :slides-per-view="1"
      :space-between="0"
      :effect="'fade'"
      :autoplay="{ delay: 5000, disableOnInteraction: false }"
      :pagination="{ clickable: true, dynamicBullets: true }"
      :navigation="true"
      :loop="true"
      class="h-full"
    >
      <swiper-slide v-for="(slide, index) in slides" :key="index" class="relative">
        <!-- 背景图 -->
        <div 
          class="absolute inset-0 bg-cover bg-center"
          :style="{ backgroundImage: `url(${slide.image})` }"
        >
          <!-- 渐变遮罩 -->
          <div class="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/70 to-dark/50"></div>
        </div>
        
        <!-- 内容 -->
        <div class="relative h-full container mx-auto px-6 flex items-center">
          <div class="max-w-2xl">
            <h1 
              class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
              data-swiper-parallax="-300"
            >
              {{ slide.title }}
            </h1>
            <p 
              class="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed"
              data-swiper-parallax="-200"
            >
              {{ slide.description }}
            </p>
            <div 
              class="flex flex-wrap gap-4"
              data-swiper-parallax="-100"
            >
              <router-link 
                :to="slide.link"
                class="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-medium transition transform hover:scale-105"
              >
                了解更多
              </router-link>
              <router-link 
                to="/contact"
                class="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition border border-white/20"
              >
                联系我们
              </router-link>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>

    <!-- 滚动提示 -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <div class="flex flex-col items-center text-gray-400">
        <span class="text-sm mb-2">向下滚动</span>
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination, Navigation, EffectFade, Parallax } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/effect-fade'

const modules = [Autoplay, Pagination, Navigation, EffectFade, Parallax]

const slides = [
  {
    title: '守护低空安全',
    description: '专业无人机反制系统解决方案，为机场、政府、能源等关键基础设施提供全方位低空安全防护',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1920&q=80',
    link: '/solutions'
  },
  {
    title: '全天候智能侦测',
    description: '采用雷达+光电+无线电监测多手段融合技术，实现对无人机的全天候、全天时探测识别',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1920&q=80',
    link: '/products?cat=detection'
  },
  {
    title: '精准高效干扰',
    description: '自主研发的多频段干扰设备，可精准压制无人机通信链路，实现安全迫降或驱离',
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=1920&q=80',
    link: '/products?cat=jammer'
  },
  {
    title: '200+成功案例',
    description: '已服务全国200+机场及重点设施，累计拦截非法无人机10000+架次，保障空域安全',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80',
    link: '/cases'
  }
]
</script>

<style scoped>
.hero-banner :deep(.swiper-pagination) {
  bottom: 80px;
}

.hero-banner :deep(.swiper-pagination-bullet) {
  width: 12px;
  height: 12px;
  background: rgba(255, 255, 255, 0.3);
  opacity: 1;
}

.hero-banner :deep(.swiper-pagination-bullet-active) {
  background: #3b82f6;
  width: 30px;
  border-radius: 6px;
}

.hero-banner :deep(.swiper-button-prev),
.hero-banner :deep(.swiper-button-next) {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  backdrop-filter: blur(10px);
}

.hero-banner :deep(.swiper-button-prev::after),
.hero-banner :deep(.swiper-button-next::after) {
  font-size: 18px;
  color: white;
}

.hero-banner :deep(.swiper-button-prev:hover),
.hero-banner :deep(.swiper-button-next:hover) {
  background: rgba(59, 130, 246, 0.5);
}
</style>