<template>
  <div class="contact-page">
    <section class="pt-40 pb-16 bg-gradient-to-b from-primary/20 to-dark">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">联系我们</h1>
        <p class="text-gray-400 max-w-2xl mx-auto">如有任何问题或需求，欢迎随时联系</p>
      </div>
    </section>

    <section class="py-16 bg-dark">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AnimatedSection animation="fadeInLeft">
            <div class="glass rounded-xl p-8">
              <h2 class="text-2xl font-bold text-white mb-6">发送咨询</h2>
              <form @submit.prevent="handleSubmit" class="space-y-4">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input v-model="form.name" type="text" placeholder="您的姓名" class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-primary focus:outline-none"/>
                  <input v-model="form.phone" type="tel" placeholder="联系电话" class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-primary focus:outline-none"/>
                </div>
                <input v-model="form.email" type="email" placeholder="电子邮箱" class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-primary focus:outline-none"/>
                <input v-model="form.company" type="text" placeholder="公司名称" class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-primary focus:outline-none"/>
                <textarea v-model="form.message" rows="4" placeholder="请描述您的需求..." class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-primary focus:outline-none resize-none"></textarea>
                <button type="submit" class="w-full py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-medium transition">
                  提交咨询
                </button>
              </form>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeInRight">
            <div class="space-y-8">
              <div class="glass rounded-xl p-6">
                <h3 class="text-xl font-semibold text-white mb-4">联系方式</h3>
                <div class="space-y-4">
                  <div class="flex items-center text-gray-400">
                    <svg class="w-6 h-6 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                    <span>400-888-9999</span>
                  </div>
                  <div class="flex items-center text-gray-400">
                    <svg class="w-6 h-6 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    <span>info@skyshield.com</span>
                  </div>
                  <div class="flex items-start text-gray-400">
                    <svg class="w-6 h-6 mr-3 mt-0.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    <span>深圳市南山区科技园南区</span>
                  </div>
                </div>
              </div>
              <div class="glass rounded-xl p-6">
                <h3 class="text-xl font-semibold text-white mb-4">工作时间</h3>
                <div class="space-y-2 text-gray-400">
                  <p>周一至周五: 9:00 - 18:00</p>
                  <p>周六: 9:00 - 12:00</p>
                  <p>周日及法定节假日: 休息</p>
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
import { ref } from 'vue'
import AnimatedSection from '@/components/AnimatedSection.vue'

const form = ref({
  name: '',
  phone: '',
  email: '',
  company: '',
  message: ''
})

const handleSubmit = async () => {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })
    if (response.ok) {
      alert('提交成功！我们会尽快与您联系。')
      form.value = { name: '', phone: '', email: '', company: '', message: '' }
    }
  } catch (error) {
    console.error('提交失败:', error)
  }
}
</script>