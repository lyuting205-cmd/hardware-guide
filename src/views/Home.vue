<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="max-w-2xl">
          <h1 class="text-4xl sm:text-5xl font-bold leading-tight mb-4">
            找到最适合你的<br />
            <span class="text-blue-200">硬件装备</span>
          </h1>
          <p class="text-blue-100 text-lg mb-8">
            专业评测 · 真实数据 · 智能对比，帮你做出最明智的购买决策
          </p>
          <div class="flex flex-col sm:flex-row gap-3">
            <router-link to="/products" class="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              浏览全部产品
            </router-link>
            <router-link to="/compare" class="inline-flex items-center justify-center gap-2 bg-blue-500 bg-opacity-40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-opacity-60 transition-colors border border-blue-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              产品对比
            </router-link>
          </div>
        </div>
      </div>
      <!-- Wave -->
      <div class="h-12 bg-gray-50" style="clip-path: ellipse(55% 100% at 50% 100%)"></div>
    </section>

    <!-- Stats Bar -->
    <section class="bg-white border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <div class="text-2xl font-bold text-blue-600">{{ products.length }}+</div>
            <div class="text-sm text-gray-500 mt-1">精选产品</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-blue-600">{{ categories.length - 1 }}</div>
            <div class="text-sm text-gray-500 mt-1">硬件分类</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-blue-600">{{ recommendedCount }}</div>
            <div class="text-sm text-gray-500 mt-1">编辑推荐</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-blue-600">实时</div>
            <div class="text-sm text-gray-500 mt-1">价格更新</div>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Category Grid -->
      <section class="mb-14">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-900">按分类浏览</h2>
        </div>
        <div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          <button
            v-for="cat in categories.slice(1)"
            :key="cat.id"
            @click="goCategory(cat.id)"
            class="flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all group"
          >
            <span class="text-2xl group-hover:scale-110 transition-transform">{{ cat.icon }}</span>
            <span class="text-xs font-medium text-gray-600 group-hover:text-blue-600 transition-colors">{{ cat.name }}</span>
          </button>
        </div>
      </section>

      <!-- Recommended Products -->
      <section class="mb-14">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-900">编辑推荐</h2>
          <router-link to="/products" class="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
            查看全部
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ProductCard
            v-for="product in recommendedProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </section>

      <!-- Hot Categories Showcase -->
      <section class="mb-14">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">热门分类精选</h2>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div v-for="cat in hotCategories" :key="cat.id"
            class="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between px-5 pt-5 pb-3">
              <div class="flex items-center gap-2">
                <span class="text-xl">{{ cat.icon }}</span>
                <h3 class="font-bold text-gray-900">{{ cat.name }}</h3>
              </div>
              <button @click="goCategory(cat.id)" class="text-xs text-blue-600 hover:text-blue-700 font-medium">
                更多 →
              </button>
            </div>
            <div class="divide-y divide-gray-50">
              <div
                v-for="(product, idx) in getCategoryProducts(cat.id)"
                :key="product.id"
                @click="goDetail(product.id)"
                class="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <span class="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  :class="idx === 0 ? 'bg-amber-400 text-white' : idx === 1 ? 'bg-gray-300 text-white' : 'bg-orange-300 text-white'">
                  {{ idx + 1 }}
                </span>
                <img :src="product.image" :alt="product.name" class="w-10 h-10 object-cover rounded-lg bg-gray-100 shrink-0" />
                <div class="flex-1 min-w-0">
                  <div class="text-sm font-medium text-gray-800 truncate">{{ product.name }}</div>
                  <RatingStars :rating="product.rating" :reviewCount="product.reviewCount" class="mt-0.5" />
                </div>
                <div class="text-sm font-bold text-gray-900 shrink-0">¥{{ product.price.toLocaleString() }}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Feature Highlights -->
      <section>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div class="bg-blue-50 rounded-2xl p-6">
            <div class="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="font-bold text-gray-900 mb-2">专业评测</h3>
            <p class="text-sm text-gray-600">每款产品经过专业团队实测，提供真实可靠的性能数据和使用体验。</p>
          </div>
          <div class="bg-green-50 rounded-2xl p-6">
            <div class="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 class="font-bold text-gray-900 mb-2">智能对比</h3>
            <p class="text-sm text-gray-600">最多同时对比4款产品，规格参数一目了然，轻松做出最优选择。</p>
          </div>
          <div class="bg-purple-50 rounded-2xl p-6">
            <div class="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="font-bold text-gray-900 mb-2">价格追踪</h3>
            <p class="text-sm text-gray-600">实时更新市场价格，标注历史最低价，帮你在最佳时机出手。</p>
          </div>
        </div>
      </section>
    </div>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-gray-400">
        © 2025 极客硬件导购 · 专业 · 客观 · 实用
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../store/index.js'
import { categories, products } from '../data/products.js'
import ProductCard from '../components/ProductCard.vue'
import RatingStars from '../components/RatingStars.vue'

const router = useRouter()
const store = useProductStore()

const recommendedProducts = computed(() =>
  products.filter(p => p.recommended).slice(0, 4)
)
const recommendedCount = computed(() => products.filter(p => p.recommended).length)

const hotCategories = computed(() =>
  categories.filter(c => ['cpu', 'gpu', 'laptop', 'monitor'].includes(c.id))
)

function getCategoryProducts(catId) {
  return products
    .filter(p => p.category === catId)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)
}

function goCategory(catId) {
  store.setCategory(catId)
  router.push('/products')
}

function goDetail(id) {
  router.push(`/product/${id}`)
}
</script>
