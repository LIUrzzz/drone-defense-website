<template>
  <section 
    ref="sectionRef"
    class="section-item min-h-screen flex items-center justify-center"
    :class="{ 'active': isActive }"
  >
    <slot></slot>
  </section>
</template>

<script setup>
import { ref, inject, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  id: {
    type: String,
    default: () => `section-${Math.random().toString(36).substr(2, 9)}`
  }
})

const sectionRef = ref(null)
const fullpage = inject('fullpage', { currentSection: ref(0), addSection: () => {}, removeSection: () => {}, totalSections: ref(0) })

const isActive = computed(() => {
  return fullpage.currentSection.value === fullpage.sections?.value?.findIndex(s => s.id === props.id)
})

onMounted(() => {
  if (fullpage.addSection) {
    fullpage.addSection({
      id: props.id,
      element: sectionRef.value
    })
  }
})

onUnmounted(() => {
  if (fullpage.removeSection) {
    fullpage.removeSection(props.id)
  }
})
</script>