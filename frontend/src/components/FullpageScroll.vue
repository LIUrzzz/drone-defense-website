<template>
  <div ref="container" class="fullpage-scroll">
    <slot></slot>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, provide, computed } from 'vue'

const container = ref(null)
const currentSection = ref(0)
const isScrolling = ref(false)
const sections = ref([])

const addSection = (section) => {
  sections.value.push(section)
}

const removeSection = (id) => {
  sections.value = sections.value.filter(s => s.id !== id)
}

provide('fullpage', {
  addSection,
  removeSection,
  currentSection,
  totalSections: computed(() => sections.value.length)
})

const scrollToSection = (index) => {
  if (isScrolling.value || index < 0 || index >= sections.value.length) return
  
  isScrolling.value = true
  currentSection.value = index
  
  const targetSection = sections.value[index]
  if (targetSection?.element) {
    targetSection.element.scrollIntoView({ behavior: 'smooth' })
  }
  
  setTimeout(() => {
    isScrolling.value = false
  }, 800)
}

const handleWheel = (e) => {
  if (isScrolling.value) {
    e.preventDefault()
    return
  }
  
  const direction = e.deltaY > 0 ? 1 : -1
  const nextSection = currentSection.value + direction
  
  if (nextSection >= 0 && nextSection < sections.value.length) {
    e.preventDefault()
    scrollToSection(nextSection)
  }
}

const handleScroll = () => {
  if (isScrolling.value) return
  
  const scrollTop = window.scrollY
  const windowHeight = window.innerHeight
  const newSection = Math.round(scrollTop / windowHeight)
  
  if (newSection !== currentSection.value && newSection >= 0 && newSection < sections.value.length) {
    currentSection.value = newSection
  }
}

onMounted(() => {
  window.addEventListener('wheel', handleWheel, { passive: false })
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('wheel', handleWheel)
  window.removeEventListener('scroll', handleScroll)
})

defineExpose({
  scrollToSection,
  currentSection
})
</script>

<style scoped>
.fullpage-scroll {
  overflow-x: hidden;
}
</style>