<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">产品对比</h1>
        <p class="text-sm text-gray-400 mt-1">最多同时对比 4 款产品</p>
      </div>
      <button v-if="store.compareList.length > 0" @click="store.clearCompare"
        class="text-sm text-red-500 hover:text-red-600 font-medium transition-colors">
        清空对比
      </button>
    </div>

    <!-- Empty State -->
    <div v-if="store.compareList.length === 0" class="text-center py-32">
      <div class="text-6xl mb-4">📊</div>
      <h2 class="text-xl font-bold text-gray-700 mb-2">还没有添加对比产品</h2>
      <p class="text-gray-400 text-sm mb-6">在产品列表或详情页点击对比按钮，最多可添加 4 款产品</p>
      <router-link to="/products" class="btn-primary inline-block">去选择产品</router-link>
    </div>

    <!-- Compare Table -->
    <div v-else class="overflow-x-auto">
      <div class="min-w-max">
        <!-- Product Headers -->
        <div class="grid gap-4 mb-6" :style="gridStyle">
          <!-- Label column -->
          <div class="w-36"></div>
          <!-- Product columns -->
          <div v-for="product in store.compareProducts" :key="product.id"
            class="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div class="relative">
              <img :src="product.image" :alt="product.name" class="w-full h-36 object-cover bg-gray-100" />
              <button @click="store.toggleCompare(product.id)"
                class="absolute top-2 right-2 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span v-if="product.recommended"
                class="absolute top-2 left-2 badge bg-blue-600 text-white text-xs">推荐</span>
            </div>
            <div class="p-3">
              <div class="text-xs text-blue-600 font-medium mb-0.5">{{ product.brand }}</div>
              <h3 class="font-semibold text-gray-900 text-sm leading-snug mb-2 line-clamp-2">{{ product.name }}</h3>
              <RatingStars :rating="product.rating" :reviewCount="product.reviewCount" />
              <div class="mt-2 text-lg font-bold text-gray-900">¥{{ product.price.toLocaleString() }}</div>
            </div>
          </div>
          <!-- Add slot -->
          <div v-if="store.compareList.length < 4"
            class="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center min-h-[220px] cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all group"
            @click="$router.push('/products')">
            <svg class="w-8 h-8 text-gray-300 group-hover:text-blue-400 transition-colors mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            <span class="text-sm text-gray-400 group-hover:text-blue-500 transition-colors">添加产品</span>
          </div>
        </div>

        <!-- Comparison Rows -->
        <div class="space-y-1">
          <!-- Price Row -->
          <CompareRow label="价格" :highlight="true">
            <template #default="{ product }">
              <div class="text-center">
                <div class="font-bold text-gray-900">¥{{ product.price.toLocaleString() }}</div>
                <div v-if="product.originalPrice > product.price" class="text-xs text-gray-400 line-through">
                  ¥{{ product.originalPrice.toLocaleString() }}
                </div>
              </div>
            </template>
          </CompareRow>

          <!-- Rating Row -->
          <CompareRow label="评分">
            <template #default="{ product }">
              <div class="flex flex-col items-center gap-1">
                <span class="text-lg font-bold text-amber-500">{{ product.rating }}</span>
                <RatingStars :rating="product.rating" :showCount="false" />
                <span class="text-xs text-gray-400">{{ product.reviewCount.toLocaleString() }} 评价</span>
              </div>
            </template>
          </CompareRow>

          <!-- Specs Rows -->
          <template v-for="specKey in allSpecKeys" :key="specKey">
            <CompareRow :label="specKey">
              <template #default="{ product }">
                <div class="text-center text-sm text-gray-700">
                  {{ product.specs[specKey] || '—' }}
                </div>
              </template>
            </CompareRow>
          </template>

          <!-- Pros Row -->
          <CompareRow label="优点">
            <template #default="{ product }">
              <ul class="space-y-1">
                <li v-for="pro in product.pros" :key="pro"
                  class="flex items-start gap-1 text-xs text-gray-700">
                  <span class="text-green-500 shrink-0">✓</span>{{ pro }}
                </li>
              </ul>
            </template>
          </CompareRow>

          <!-- Cons Row -->
          <CompareRow label="缺点">
            <template #default="{ product }">
              <ul class="space-y-1">
                <li v-for="con in product.cons" :key="con"
                  class="flex items-start gap-1 text-xs text-gray-700">
                  <span class="text-red-400 shrink-0">✗</span>{{ con }}
                </li>
              </ul>
            </template>
          </CompareRow>

          <!-- Recommended Row -->
          <CompareRow label="编辑推荐" :highlight="true">
            <template #default="{ product }">
              <div class="flex justify-center">
                <span v-if="product.recommended" class="badge bg-blue-100 text-blue-700">✓ 推荐</span>
                <span v-else class="text-gray-300 text-sm">—</span>
              </div>
            </template>
          </CompareRow>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, h, defineComponent } from 'vue'
import { useProductStore } from '../store/index.js'
import RatingStars from '../components/RatingStars.vue'

const store = useProductStore()

const gridStyle = computed(() => {
  const cols = 1 + store.compareProducts.length + (store.compareList.length < 4 ? 1 : 0)
  return `grid-template-columns: 9rem repeat(${cols - 1}, minmax(180px, 1fr))`
})

const allSpecKeys = computed(() => {
  const keys = new Set()
  store.compareProducts.forEach(p => {
    Object.keys(p.specs).forEach(k => keys.add(k))
  })
  return [...keys]
})

// Inline CompareRow component
const CompareRow = defineComponent({
  props: {
    label: String,
    highlight: Boolean,
  },
  setup(props, { slots }) {
    return () => h(
      'div',
      {
        class: [
          'grid gap-4 rounded-xl px-2 py-3',
          props.highlight ? 'bg-blue-50' : 'bg-white hover:bg-gray-50',
        ],
        style: gridStyle.value,
      },
      [
        h('div', { class: 'w-36 flex items-center' },
          h('span', { class: 'text-xs font-semibold text-gray-500 uppercase tracking-wide' }, props.label)
        ),
        ...store.compareProducts.map(product =>
          h('div', { class: 'flex items-center justify-center px-2' },
            slots.default ? slots.default({ product }) : null
          )
        ),
        store.compareList.length < 4
          ? h('div', { class: 'flex items-center justify-center' }, h('span', { class: 'text-gray-200 text-sm' }, '—'))
          : null,
      ].filter(Boolean)
    )
  },
})
</script>
