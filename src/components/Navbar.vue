<template>
  <nav class="bg-gray-950 border-b border-white/10 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-14">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2">
          <div class="w-7 h-7 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
            </svg>
          </div>
          <span class="font-bold text-white text-base">极客硬件导购</span>
        </router-link>

        <!-- Search Bar -->
        <div class="flex-1 max-w-md mx-6 hidden md:block">
          <div class="relative">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none"
              stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" />
            </svg>
            <input v-model="searchInput" @keyup.enter="doSearch" type="text" placeholder="搜索产品、品牌..."
              class="w-full pl-9 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-colors" />
          </div>
        </div>

        <!-- Nav Links -->
        <div class="flex items-center gap-1">
          <router-link to="/products"
            class="px-3 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            全部产品
          </router-link>
          <router-link to="/compare"
            class="relative px-3 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            对比
            <span v-if="compareCount > 0"
              class="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {{ compareCount }}
            </span>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../store/index.js'

const router = useRouter()
const store = useProductStore()
const searchInput = ref('')

const compareCount = computed(() => store.compareList.length)

function doSearch() {
  if (searchInput.value.trim()) {
    store.setSearch(searchInput.value)
    router.push('/products')
  }
}
</script>
