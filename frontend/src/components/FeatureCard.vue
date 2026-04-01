<template>
  <div class="feature-card glass rounded-xl p-6 hover:glow transition-all duration-300 cursor-pointer group">
    <div class="w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-colors"
         :class="iconBgClass">
      <slot name="icon">
        <svg class="w-7 h-7" :class="iconClass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
      </slot>
    </div>
    <h3 class="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
      {{ title }}
    </h3>
    <p class="text-gray-400 text-sm leading-relaxed">
      {{ description }}
    </p>
    <div class="mt-4 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
      <span>了解更多</span>
      <svg class="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  iconBgClass: {
    type: String,
    default: 'bg-primary/20'
  },
  iconClass: {
    type: String,
    default: 'text-primary'
  }
})
</script>

<style scoped>
.feature-card {
  transform: translateY(0);
}

.feature-card:hover {
  transform: translateY(-5px);
}
</style>