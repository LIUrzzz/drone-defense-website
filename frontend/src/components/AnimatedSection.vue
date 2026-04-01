<template>
  <div ref="element" class="animated-element" :class="[animationClass, { 'animate__animated': isVisible }]">
    <slot></slot>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  animation: {
    type: String,
    default: 'fadeInUp'
  },
  duration: {
    type: Number,
    default: 1000
  },
  delay: {
    type: Number,
    default: 0
  },
  threshold: {
    type: Number,
    default: 0.1
  }
})

const element = ref(null)
const isVisible = ref(false)

const animationClass = ref(`animate__${props.animation}`)

const observer = ref(null)

onMounted(() => {
  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            isVisible.value = true
          }, props.delay)
          observer.value.unobserve(entry.target)
        }
      })
    },
    {
      threshold: props.threshold
    }
  )

  if (element.value) {
    observer.value.observe(element.value)
  }
})

onUnmounted(() => {
  if (observer.value && element.value) {
    observer.value.unobserve(element.value)
  }
})
</script>

<style scoped>
.animated-element {
  opacity: 0;
  animation-duration: v-bind('duration + "ms"');
}

.animated-element.animate__animated {
  opacity: 1;
}
</style>