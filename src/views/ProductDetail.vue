<template>
  <div v-if="product" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
    <!-- Breadcrumb -->
    <nav class="flex items-center gap-2 text-sm text-gray-400 mb-6">
      <router-link to="/" class="hover:text-blue-600 transition-colors">首页</router-link>
      <span>/</span>
      <router-link to="/products" class="hover:text-blue-600 transition-colors">全部产品</router-link>
      <span>/</span>
      <button @click="goCategory" class="hover:text-blue-600 transition-colors">{{ categoryName }}</button>
      <span>/</span>
      <span class="text-gray-600 truncate max-w-xs">{{ product.name }}</span>
    </nav>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
      <!-- Left: Image -->
      <div>
        <div class="bg-white rounded-2xl border border-gray-200 overflow-hidden aspect-[4/3] flex items-center justify-center">
          <img :src="product.image" :alt="product.name" class="w-full h-full object-cover" />
        </div>
        <!-- Badges -->
        <div class="flex flex-wrap gap-2 mt-3">
          <span v-if="product.recommended" class="badge bg-blue-100 text-blue-700">✓ 编辑推荐</span>
          <span v-if="product.inStock" class="badge bg-green-100 text-green-700">● 有货</span>
          <span v-if="product.originalPrice > product.price" class="badge bg-red-100 text-red-600">
            立省 ¥{{ (product.originalPrice - product.price).toLocaleString() }}
          </span>
        </div>
      </div>

      <!-- Right: Info -->
      <div>
        <div class="text-sm font-medium text-blue-600 mb-1">{{ product.brand }}</div>
        <h1 class="text-2xl font-bold text-gray-900 mb-3">{{ product.name }}</h1>

        <RatingStars :rating="product.rating" :reviewCount="product.reviewCount" class="mb-4" />

        <!-- Price -->
        <div class="bg-gray-50 rounded-xl p-4 mb-5">
          <div class="flex items-end gap-3">
            <span class="text-3xl font-bold text-gray-900">¥{{ product.price.toLocaleString() }}</span>
            <span v-if="product.originalPrice > product.price" class="text-lg text-gray-400 line-through mb-0.5">
              ¥{{ product.originalPrice.toLocaleString() }}
            </span>
            <span v-if="product.originalPrice > product.price"
              class="mb-0.5 text-sm font-semibold text-red-500">
              {{ Math.round((1 - product.price / product.originalPrice) * 100) }}% OFF
            </span>
          </div>
        </div>

        <!-- Tags -->
        <div class="flex flex-wrap gap-2 mb-5">
          <span v-for="tag in product.tags" :key="tag"
            class="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">{{ tag }}</span>
        </div>

        <!-- Description -->
        <p class="text-gray-600 text-sm leading-relaxed mb-6">{{ product.description }}</p>

        <!-- Actions -->
        <div class="flex gap-3">
          <button
            @click="store.toggleCompare(product.id)"
            :class="[
              'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all border',
              store.isInCompare(product.id)
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:text-blue-600'
            ]"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            {{ store.isInCompare(product.id) ? '已加入对比' : '加入对比' }}
          </button>
          <a href="#" @click.prevent
            class="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm bg-blue-600 hover:bg-blue-700 text-white transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            去购买
          </a>
        </div>
      </div>
    </div>

    <!-- Detail Tabs -->
    <div class="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-8">
      <!-- Tab Nav -->
      <div class="flex border-b border-gray-200">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'px-6 py-4 text-sm font-medium transition-colors border-b-2 -mb-px',
            activeTab === tab.id
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab Content -->
      <div class="p-6">
        <!-- Specs -->
        <div v-if="activeTab === 'specs'">
          <table class="w-full">
            <tbody class="divide-y divide-gray-100">
              <tr v-for="(value, key) in product.specs" :key="key">
                <td class="py-3 pr-6 text-sm font-medium text-gray-500 w-1/3">{{ key }}</td>
                <td class="py-3 text-sm text-gray-900">{{ value }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pros & Cons -->
        <div v-if="activeTab === 'review'" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 class="font-semibold text-green-700 mb-3 flex items-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              优点
            </h3>
            <ul class="space-y-2">
              <li v-for="pro in product.pros" :key="pro"
                class="flex items-start gap-2 text-sm text-gray-700">
                <span class="text-green-500 mt-0.5">✓</span>
                {{ pro }}
              </li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold text-red-600 mb-3 flex items-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
              </svg>
              缺点
            </h3>
            <ul class="space-y-2">
              <li v-for="con in product.cons" :key="con"
                class="flex items-start gap-2 text-sm text-gray-700">
                <span class="text-red-400 mt-0.5">✗</span>
                {{ con }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Overview -->
        <div v-if="activeTab === 'overview'">
          <p class="text-gray-700 leading-relaxed">{{ product.description }}</p>
          <div class="mt-6 p-4 bg-blue-50 rounded-xl">
            <div class="flex items-center gap-2 mb-2">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="font-semibold text-blue-800 text-sm">编辑总结</span>
            </div>
            <p class="text-sm text-blue-700">
              综合评分 <strong>{{ product.rating }}/5.0</strong>，
              共 <strong>{{ product.reviewCount.toLocaleString() }}</strong> 条用户评价。
              {{ product.recommended ? '本产品获得编辑推荐，性价比出色，值得购买。' : '本产品适合有特定需求的用户，购买前请仔细对比。' }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <section>
      <h2 class="text-xl font-bold text-gray-900 mb-4">同类产品推荐</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ProductCard
          v-for="p in relatedProducts"
          :key="p.id"
          :product="p"
        />
      </div>
    </section>
  </div>

  <!-- Not Found -->
  <div v-else class="text-center py-32">
    <div class="text-5xl mb-4">😕</div>
    <h2 class="text-xl font-bold text-gray-700 mb-2">产品不存在</h2>
    <router-link to="/products" class="btn-primary inline-block mt-4">返回产品列表</router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../store/index.js'
import { categories } from '../data/products.js'
import ProductCard from '../components/ProductCard.vue'
import RatingStars from '../components/RatingStars.vue'

const route = useRoute()
const router = useRouter()
const store = useProductStore()

const activeTab = ref('specs')
const tabs = [
  { id: 'specs', label: '规格参数' },
  { id: 'review', label: '优缺点' },
  { id: 'overview', label: '综合评价' },
]

const product = computed(() =>
  store.products.find(p => p.id === Number(route.params.id))
)

const categoryName = computed(() => {
  if (!product.value) return ''
  const cat = categories.find(c => c.id === product.value.category)
  return cat ? cat.name : ''
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return store.products
    .filter(p => p.category === product.value.category && p.id !== product.value.id)
    .slice(0, 4)
})

function goCategory() {
  if (product.value) {
    store.setCategory(product.value.category)
    router.push('/products')
  }
}
</script>
