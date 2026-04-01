<template>
  <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" :class="scrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg' : 'bg-transparent'">
    <!-- 主导航 -->
    <nav class="container mx-auto px-6">
      <!-- 第一行：Logo居中，右侧放快捷操作 -->
      <div class="flex items-center justify-between h-20">
        <!-- Logo居中 -->
        <div class="flex-1">
          <!-- 占位 -->
        </div>
        
        <router-link to="/" class="flex items-center space-x-3">
          <div class="w-12 h-12 bg-gradient-to-br from-primary to-blue-400 rounded-lg flex items-center justify-center">
            <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div class="hidden sm:block">
            <span class="text-xl font-bold text-white">天盾防务</span>
            <p class="text-xs text-gray-400">SkyShield Defense</p>
          </div>
        </router-link>
        
        <div class="flex-1 flex justify-end items-center space-x-4">
          <!-- 登录按钮 -->
          <router-link to="/login" class="hidden md:block px-4 py-1.5 bg-primary/20 rounded hover:bg-primary/30 transition text-sm">
            登录
          </router-link>
          <!-- 移动端菜单按钮 -->
          <button 
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden p-2 text-gray-300 hover:text-white"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- 第二行：导航菜单居中 + Mega菜单容器 -->
      <div 
        class="hidden lg:flex justify-center items-center h-14 border-t border-white/10 relative group"
        @mouseenter="handleMenuEnter"
        @mouseleave="handleMenuLeave"
      >
        <div class="flex items-center space-x-1">
          <div 
            v-for="item in menuItems" 
            :key="item.name"
            class="relative"
            @mouseenter="handleItemEnter(item.name)"
          >
            <router-link 
              :to="item.path" 
              class="px-5 py-2 text-gray-300 hover:text-white transition flex items-center font-medium cursor-pointer"
              :class="{ 'text-white': activeItem === item.name }"
            >
              {{ item.name }}
              <svg v-if="item.children" class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </router-link>
          </div>
        </div>

        <!-- 两列式Mega菜单 - 包含在group内，保持显示 -->
        <transition name="mega-menu">
          <div 
            v-if="activeItem"
            class="absolute top-full left-1/2 transform -translate-x-1/2 w-[800px] bg-dark/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl overflow-hidden z-50 pt-2 pb-2"
            @mouseenter="handleMenuEnter"
            @mouseleave="handleMenuLeave"
          >
            <div class="flex min-h-[300px]">
              <!-- 左侧：所有导航项 -->
              <div class="w-1/3 border-r border-white/10 py-4">
                <div 
                  v-for="item in menuItems" 
                  :key="item.name"
                  @mouseenter="handleItemEnter(item.name)"
                  class="px-6 py-3 cursor-pointer transition"
                  :class="activeItem === item.name ? 'bg-primary/20 text-white' : 'text-gray-400 hover:text-gray-200'"
                >
                  <div class="flex items-center justify-between">
                    <span class="font-medium">{{ item.name }}</span>
                    <svg v-if="item.children" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <!-- 右侧：当前选中项的子内容 -->
              <div class="w-2/3 p-6">
                <template v-if="currentItemData">
                  <div class="grid grid-cols-2 gap-3">
                    <router-link 
                      v-for="child in currentItemData.data" 
                      :key="child.name"
                      :to="child.path"
                      class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/5 transition group"
                    >
                      <div class="w-10 h-10 rounded-lg flex items-center justify-center" 
                           :class="currentItemData.iconBg">
                        <svg class="w-5 h-5" :class="currentItemData.iconClass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                      </div>
                      <div>
                        <div class="text-white font-medium group-hover:text-primary transition">{{ child.name }}</div>
                        <div class="text-gray-500 text-xs">{{ child.desc || '了解更多' }}</div>
                      </div>
                    </router-link>
                  </div>
                  
                  <!-- 如果有描述，显示在底部 -->
                  <div v-if="currentItemData.description" class="mt-6 pt-6 border-t border-white/10">
                    <p class="text-gray-400 text-sm leading-relaxed">{{ currentItemData.description }}</p>
                    <router-link :to="currentItemData.path" class="inline-flex items-center mt-3 text-primary hover:text-blue-400 transition text-sm font-medium">
                      查看更多
                      <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                      </svg>
                    </router-link>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </nav>

    <!-- 移动端菜单 -->
    <transition name="slide-up">
      <div v-if="mobileMenuOpen" class="lg:hidden bg-dark/95 backdrop-blur-md border-t border-white/10">
        <div class="container mx-auto px-6 py-4">
          <div v-for="item in menuItems" :key="item.name" class="py-2">
            <div 
              @click="item.children && (expandedMobile = expandedMobile === item.name ? null : item.name)"
              class="flex items-center justify-between text-gray-300 hover:text-white cursor-pointer"
            >
              <router-link :to="item.path" @click="mobileMenuOpen = false">{{ item.name }}</router-link>
              <svg v-if="item.children" class="w-4 h-4 transition-transform" :class="expandedMobile === item.name ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </div>
            <div v-if="item.children && expandedMobile === item.name" class="pl-4 mt-2 space-y-2">
              <router-link 
                v-for="child in item.children" 
                :key="child.name"
                :to="child.path"
                @click="mobileMenuOpen = false"
                class="block py-1 text-gray-400 hover:text-white"
              >
                {{ child.name }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const mobileMenuOpen = ref(false)
const activeItem = ref(null)
const expandedMobile = ref(null)
const menuTimeout = ref(null)

// 处理鼠标进入导航区域
const handleMenuEnter = () => {
  if (menuTimeout.value) {
    clearTimeout(menuTimeout.value)
    menuTimeout.value = null
  }
}

// 处理鼠标离开导航区域
const handleMenuLeave = () => {
  menuTimeout.value = setTimeout(() => {
    activeItem.value = null
  }, 150)
}

// 处理鼠标进入菜单项
const handleItemEnter = (itemName) => {
  if (menuTimeout.value) {
    clearTimeout(menuTimeout.value)
    menuTimeout.value = null
  }
  activeItem.value = itemName
}

const menuItems = [
  {
    name: '解决方案',
    path: '/solutions',
    children: [
      { name: '机场防护', path: '/solutions?cat=airport', desc: '保障航空器起降安全' },
      { name: '政府机构', path: '/solutions?cat=government', desc: '保护重要会议安全' },
      { name: '能源设施', path: '/solutions?cat=energy', desc: '防护关键基础设施' },
      { name: '大型活动', path: '/solutions?cat=event', desc: '临时性低空安全保护' },
      { name: '边境防御', path: '/solutions?cat=border', desc: '大范围侦测拦截' }
    ]
  },
  {
    name: '产品中心',
    path: '/products',
    children: [
      { name: '侦测系统', path: '/products?cat=detection', desc: '雷达+光电侦测' },
      { name: '干扰设备', path: '/products?cat=jammer', desc: '信号压制设备' },
      { name: '诱骗系统', path: '/products?cat=spoofing', desc: 'GNSS信号诱骗' },
      { name: '综合平台', path: '/products?cat=platform', desc: '一体化管控平台' }
    ]
  },
  {
    name: '成功案例',
    path: '/cases',
    children: [
      { name: '机场案例', path: '/cases?cat=airport', desc: '200+机场防护经验' },
      { name: '政府案例', path: '/cases?cat=government', desc: '省级项目案例' },
      { name: '能源案例', path: '/cases?cat=energy', desc: '电力石化案例' }
    ]
  },
  {
    name: '新闻中心',
    path: '/news',
    children: [
      { name: '公司动态', path: '/news?cat=company', desc: '最新新闻发布' },
      { name: '行业资讯', path: '/news?cat=industry', desc: '行业趋势分析' }
    ]
  },
  {
    name: '关于我们',
    path: '/about',
    children: [
      { name: '公司简介', path: '/about', desc: '了解天盾防务' },
      { name: '企业文化', path: '/about?tab=culture', desc: '价值观与愿景' },
      { name: '资质荣誉', path: '/about?tab=honor', desc: '权威认证' },
      { name: '联系我们', path: '/contact', desc: '联系我们的方式' }
    ]
  }
]

// 当前选中项的数据
const currentItemData = computed(() => {
  if (!activeItem.value) return null
  
  const item = menuItems.find(m => m.name === activeItem.value)
  if (!item) return null
  
  if (!item.children) {
    return {
      data: [],
      description: `浏览${item.name}相关内容`,
      path: item.path
    }
  }
  
  // 根据不同类型设置不同的图标样式
  const iconConfigs = {
    '解决方案': { iconBg: 'bg-blue-500/20', iconClass: 'text-blue-400' },
    '产品中心': { iconBg: 'bg-green-500/20', iconClass: 'text-green-400' },
    '成功案例': { iconBg: 'bg-purple-500/20', iconClass: 'text-purple-400' },
    '新闻中心': { iconBg: 'bg-yellow-500/20', iconClass: 'text-yellow-400' },
    '关于我们': { iconBg: 'bg-red-500/20', iconClass: 'text-red-400' }
  }
  
  const config = iconConfigs[item.name] || { iconBg: 'bg-primary/20', iconClass: 'text-primary' }
  
  return {
    data: item.children,
    description: item.children?.length ? `查看所有${item.name}` : '',
    path: item.path,
    iconBg: config.iconBg,
    iconClass: config.iconClass
  }
})

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (menuTimeout.value) {
    clearTimeout(menuTimeout.value)
  }
})
</script>

<style scoped>
.mega-menu-enter-active,
.mega-menu-leave-active {
  transition: all 0.3s ease;
}

.mega-menu-enter-from,
.mega-menu-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}

.mega-menu-enter-to,
.mega-menu-leave-from {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
</style>