<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Sidebar Filters -->
      <aside class="w-full lg:w-60 shrink-0">
        <div class="bg-white rounded-xl border border-gray-200 p-4 sticky top-20">
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-bold text-gray-900">筛选</h2>
            <button @click="store.resetFilters" class="text-xs text-blue-600 hover:text-blue-700">重置</button>
          </div>

          <!-- Category -->
          <div class="mb-5">
            <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">分类</h3>
            <div class="space-y-1">
              <button
                v-for="cat in categories"
                :key="cat.id"
                @click="store.setCategory(cat.id)"
                :class="[
                  'w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-2',
                  store.selectedCategory === cat.id
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                ]"
              >
                <span>{{ cat.icon }}</span>
                <span>{{ cat.name }}</span>
                <span class="ml-auto text-xs text-gray-400">{{ getCategoryCount(cat.id) }}</span>
              </button>
            </div>
          </div>

          <!-- Price Range -->
          <div class="mb-5">
            <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">价格区间</h3>
            <div class="flex items-center gap-2 mb-2">
              <input
                type="number"
                :value="store.priceRange[0]"
                @change="e => store.setPriceRange([+e.target.value, store.priceRange[1]])"
                class="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center focus:outline-none focus:border-blue-400"
                placeholder="最低"
              />
              <span class="text-gray-400 text-xs">—</span>
              <input
                type="number"
                :value="store.priceRange[1]"
                @change="e => store.setPriceRange([store.priceRange[0], +e.target.value])"
                class="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center focus:outline-none focus:border-blue-400"
                placeholder="最高"
              />
            </div>
            <div class="text-xs text-gray-400 text-center">
              ¥{{ store.priceRange[0].toLocaleString() }} ~ ¥{{ store.priceRange[1].toLocaleString() }}
            </div>
          </div>

          <!-- Brand -->
          <div class="mb-5">
            <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">品牌</h3>
            <div class="space-y-1 max-h-48 overflow-y-auto">
              <label
                v-for="brand in store.allBrands"
                :key="brand"
                class="flex items-center gap-2 px-1 py-1 rounded cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  :checked="store.selectedBrands.includes(brand)"
                  @change="store.toggleBrand(brand)"
                  class="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span class="text-sm text-gray-700">{{ brand }}</span>
              </label>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 min-w-0">
        <!-- Toolbar -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div class="flex items-center gap-2">
            <h1 class="font-bold text-gray-900">
              {{ currentCategoryName }}
            </h1>
            <span class="text-sm text-gray-400">({{ store.filteredProducts.length }} 款)</span>
          </div>
          <div class="flex items-center gap-2">
            <!-- Mobile Search -->
            <div class="relative flex-1 sm:w-48 md:hidden">
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" />
              </svg>
              <input
                v-model="searchInput"
                @input="store.setSearch(searchInput)"
                type="text"
                placeholder="搜索..."
                class="w-full pl-9 pr-3 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <!-- Sort -->
            <select
              :value="store.sortBy"
              @change="e => store.setSort(e.target.value)"
              class="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-blue-400 bg-white"
            >
              <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
            </select>
            <!-- View Toggle -->
            <div class="flex border border-gray-200 rounded-lg overflow-hidden">
              <button @click="viewMode = 'grid'"
                :class="['px-2.5 py-2 transition-colors', viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50']">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button @click="viewMode = 'list'"
                :class="['px-2.5 py-2 transition-colors', viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50']">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Active Filters -->
        <div v-if="hasActiveFilters" class="flex flex-wrap gap-2 mb-4">
          <span v-if="store.searchQuery" class="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
            搜索: {{ store.searchQuery }}
            <button @click="store.setSearch('')" class="hover:text-blue-900">×</button>
          </span>
          <span v-for="brand in store.selectedBrands" :key="brand"
            class="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
            {{ brand }}
            <button @click="store.toggleBrand(brand)" class="hover:text-blue-900">×</button>
          </span>
        </div>

        <!-- Grid View -->
        <div v-if="viewMode === 'grid'"
          class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <ProductCard
            v-for="product in store.filteredProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- List View -->
        <div v-else class="space-y-3">
          <div
            v-for="product in store.filteredProducts"
            :key="product.id"
            @click="goDetail(product.id)"
            class="card flex gap-4 p-4 cursor-pointer hover:border-blue-300 transition-all"
          >
            <img :src="product.image" :alt="product.name"
              class="w-24 h-20 object-cover rounded-lg bg-gray-100 shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="text-xs text-blue-600 font-medium mb-0.5">{{ product.brand }}</div>
                  <h3 class="font-semibold text-gray-900 text-sm leading-snug">{{ product.name }}</h3>
                </div>
                <div class="text-right shrink-0">
                  <div class="text-lg font-bold text-gray-900">¥{{ product.price.toLocaleString() }}</div>
                  <div v-if="product.originalPrice > product.price" class="text-xs text-gray-400 line-through">
                    ¥{{ product.originalPrice.toLocaleString() }}
                  </div>
                </div>
              </div>
              <RatingStars :rating="product.rating" :reviewCount="product.reviewCount" class="mt-1 mb-2" />
              <div class="flex flex-wrap gap-1">
                <span v-for="tag in product.tags.slice(0, 3)" :key="tag"
                  class="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{{ tag }}</span>
                <span v-if="product.recommended"
                  class="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">✓ 编辑推荐</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="store.filteredProducts.length === 0" class="text-center py-20">
          <div class="text-5xl mb-4">🔍</div>
          <h3 class="text-lg font-semibold text-gray-700 mb-2">没有找到匹配的产品</h3>
          <p class="text-gray-400 text-sm mb-4">试试调整筛选条件或搜索关键词</p>
          <button @click="store.resetFilters" class="btn-primary">重置筛选</button>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../store/index.js'
import { categories, sortOptions } from '../data/products.js'
import ProductCard from '../components/ProductCard.vue'
import RatingStars from '../components/RatingStars.vue'

const router = useRouter()
const store = useProductStore()
const viewMode = ref('grid')
const searchInput = ref(store.searchQuery)

const currentCategoryName = computed(() => {
  const cat = categories.find(c => c.id === store.selectedCategory)
  return cat ? cat.name : '全部产品'
})

const hasActiveFilters = computed(() =>
  store.searchQuery || store.selectedBrands.length > 0
)

function getCategoryCount(catId) {
  if (catId === 'all') return store.products.length
  return store.products.filter(p => p.category === catId).length
}

function goDetail(id) {
  router.push(`/product/${id}`)
}
</script>
