<template>
  <div class="about-page">
    <section class="pt-40 pb-16 bg-gradient-to-b from-primary/20 to-dark">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">关于我们</h1>
        <p class="text-gray-400 max-w-2xl mx-auto">守护低空安全，铸就防御坚盾</p>
      </div>
    </section>

    <section class="py-16 bg-dark">
      <div class="container mx-auto px-6">
        <AnimatedSection animation="fadeInUp">
          <div class="max-w-4xl mx-auto">
            <h2 class="text-3xl font-bold text-white mb-6">公司简介</h2>
            <p class="text-gray-400 leading-relaxed mb-8">
              天盾防务科技有限公司是一家专注于低空安全领域的高新技术企业，是国内领先的无人机反制系统解决方案提供商。
              公司集研发、生产、销售、服务于一体，为机场、政府、能源、军事等关键基础设施提供全方位的低空安全防护解决方案。
            </p>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <div class="text-center p-6 glass rounded-lg">
                <div class="text-4xl font-bold text-primary mb-2">200+</div>
                <div class="text-gray-400 text-sm">服务案例</div>
              </div>
              <div class="text-center p-6 glass rounded-lg">
                <div class="text-4xl font-bold text-primary mb-2">10000+</div>
                <div class="text-gray-400 text-sm">拦截架次</div>
              </div>
              <div class="text-center p-6 glass rounded-lg">
                <div class="text-4xl font-bold text-primary mb-2">50+</div>
                <div class="text-gray-400 text-sm">专利技术</div>
              </div>
              <div class="text-center p-6 glass rounded-lg">
                <div class="text-4xl font-bold text-primary mb-2">15年</div>
                <div class="text-gray-400 text-sm">行业经验</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
</template>

<script setup>
import AnimatedSection from '@/components/AnimatedSection.vue'
</script>