<template>
  <div class="product-card bg-dark/50 border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 group">
    <div class="relative h-48 overflow-hidden">
      <img 
        :src="image" 
        :alt="title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60"></div>
      <div class="absolute top-4 left-4">
        <span class="px-3 py-1 bg-primary/80 text-white text-xs rounded-full">
          {{ category }}
        </span>
      </div>
    </div>
    <div class="p-5">
      <h3 class="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">
        {{ title }}
      </h3>
      <p class="text-gray-400 text-sm mb-4 line-clamp-2">
        {{ description }}
      </p>
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2 text-xs text-gray-500">
          <span v-for="tag in tags" :key="tag" class="px-2 py-1 bg-white/5 rounded">
            {{ tag }}
          </span>
        </div>
        <router-link :to="link" class="text-primary hover:text-blue-400 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </router-link>
      </div>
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
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: ''
  },
  tags: {
    type: Array,
    default: () => []
  },
  link: {
    type: String,
    default: '#'
  }
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>