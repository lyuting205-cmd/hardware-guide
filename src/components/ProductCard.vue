<template>
  <div class="card group cursor-pointer overflow-hidden" @click="goDetail">
    <!-- Image -->
    <div class="relative overflow-hidden bg-gray-50">
      <img :src="product.image" :alt="product.name"
        class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
      <!-- Badges -->
      <div class="absolute top-2 left-2 flex flex-col gap-1">
        <span v-if="product.recommended"
          class="badge bg-blue-100 text-blue-700">
          ✓ 编辑推荐
        </span>
        <span v-if="product.originalPrice > product.price"
          class="badge bg-red-100 text-red-600">
          省 ¥{{ (product.originalPrice - product.price).toLocaleString() }}
        </span>
      </div>
      <!-- Compare Toggle -->
      <button
        @click.stop="toggleCompare"
        :class="[
          'absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm',
          isInCompare
            ? 'bg-blue-600 text-white'
            : 'bg-white text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100'
        ]"
        :title="isInCompare ? '取消对比' : '加入对比'"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      </button>
    </div>

    <!-- Content -->
    <div class="p-4">
      <!-- Brand & Category -->
      <div class="flex items-center justify-between mb-1">
        <span class="text-xs font-medium text-blue-600 uppercase tracking-wide">{{ product.brand }}</span>
        <span class="text-xs text-gray-400">{{ categoryName }}</span>
      </div>

      <!-- Name -->
      <h3 class="font-semibold text-gray-900 text-sm leading-snug mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
        {{ product.name }}
      </h3>

      <!-- Rating -->
      <RatingStars :rating="product.rating" :reviewCount="product.reviewCount" class="mb-3" />

      <!-- Tags -->
      <div class="flex flex-wrap gap-1 mb-3">
        <span v-for="tag in product.tags.slice(0, 3)" :key="tag"
          class="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
          {{ tag }}
        </span>
      </div>

      <!-- Price -->
      <div class="flex items-end justify-between">
        <div>
          <div class="text-xl font-bold text-gray-900">
            ¥{{ product.price.toLocaleString() }}
          </div>
          <div v-if="product.originalPrice > product.price" class="text-xs text-gray-400 line-through">
            ¥{{ product.originalPrice.toLocaleString() }}
          </div>
        </div>
        <button @click.stop="goDetail"
          class="text-xs px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          查看详情
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../store/index.js'
import { categories } from '../data/products.js'
import RatingStars from './RatingStars.vue'

const props = defineProps({
  product: { type: Object, required: true },
})

const router = useRouter()
const store = useProductStore()

const isInCompare = computed(() => store.isInCompare(props.product.id))
const categoryName = computed(() => {
  const cat = categories.find(c => c.id === props.product.category)
  return cat ? cat.name : ''
})

function goDetail() {
  router.push(`/product/${props.product.id}`)
}

function toggleCompare() {
  store.toggleCompare(props.product.id)
}
</script>
