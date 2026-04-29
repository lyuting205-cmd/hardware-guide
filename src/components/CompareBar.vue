<template>
  <Transition name="slide-up">
    <div v-if="store.compareList.length > 0"
      class="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-2xl">
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <span class="text-sm font-medium text-gray-600 shrink-0">对比栏</span>
        <div class="flex-1 flex items-center gap-3 overflow-x-auto">
          <div v-for="product in store.compareProducts" :key="product.id"
            class="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 shrink-0">
            <span class="text-sm text-gray-800 max-w-[120px] truncate">{{ product.name }}</span>
            <button @click="store.toggleCompare(product.id)"
              class="text-gray-400 hover:text-red-500 transition-colors">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <!-- Empty slots -->
          <div v-for="i in (4 - store.compareList.length)" :key="'empty-' + i"
            class="flex items-center justify-center w-28 h-8 border-2 border-dashed border-gray-200 rounded-lg shrink-0">
            <span class="text-xs text-gray-300">+ 添加产品</span>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button @click="store.clearCompare"
            class="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            清空
          </button>
          <router-link to="/compare"
            class="btn-primary text-sm py-1.5">
            开始对比 ({{ store.compareList.length }})
          </router-link>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { useProductStore } from '../store/index.js'
const store = useProductStore()
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
