<template>
  <div class="min-h-screen bg-gray-950 flex flex-col">
    <!-- Main Content -->
    <div class="flex-1 flex flex-col items-center justify-center px-4 py-16">

      <!-- Logo & Title -->
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 mb-4">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
            </svg>
          </div>
          <span class="text-white font-bold text-2xl tracking-tight">极客硬件导购</span>
        </div>
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-3">
          告诉我你的需求<br />
          <span class="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">AI 帮你选最合适的主机配置</span>
        </h1>
        <p class="text-gray-500 text-sm">描述你的使用场景和预算，获取专属推荐方案</p>
      </div>

      <!-- Chat Card -->
      <div class="w-full max-w-2xl">
        <div class="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl shadow-black/40 overflow-hidden">
          <!-- Glow border top -->
          <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

          <div class="p-6">
            <!-- Example prompts -->
            <div class="flex flex-wrap gap-2 mb-4">
              <button
                v-for="prompt in examplePrompts"
                :key="prompt"
                @click="userInput = prompt"
                class="text-xs px-3 py-1.5 rounded-full border border-white/10 text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all bg-white/5 hover:bg-cyan-500/10"
              >
                {{ prompt }}
              </button>
            </div>

            <!-- Input Area -->
            <div class="relative">
              <textarea
                v-model="userInput"
                @keydown.enter.exact.prevent="handleSubmit"
                placeholder="例如：我需要一台用于视频剪辑的电脑，预算 8000 元，希望性能强劲..."
                rows="3"
                class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm resize-none focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
              ></textarea>
              <button
                @click="handleSubmit"
                :disabled="!userInput.trim()"
                class="absolute bottom-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                :class="userInput.trim()
                  ? 'bg-gradient-to-br from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40'
                  : 'bg-white/5 text-gray-600 cursor-not-allowed'"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
            <p class="text-xs text-gray-600 mt-2">Enter 发送 · AI 功能即将上线</p>
          </div>

          <!-- AI Response Area -->
          <div v-if="showResponse" class="border-t border-white/5 px-6 py-5">
            <div class="flex items-start gap-3">
              <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 14a6 6 0 110-12 6 6 0 010 12z"/>
                </svg>
              </div>
              <div class="flex-1">
                <p class="text-xs text-cyan-400 font-medium mb-2">极客 AI · 推荐方案</p>
                <p class="text-gray-300 text-sm leading-relaxed mb-4">{{ responseText }}</p>
                <!-- Recommended Products -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    v-for="product in recommendedForUser"
                    :key="product.id"
                    @click="goDetail(product.id)"
                    class="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/5 cursor-pointer transition-all group"
                  >
                    <img :src="product.image" :alt="product.name" class="w-12 h-12 rounded-lg object-cover bg-gray-800 shrink-0" />
                    <div class="flex-1 min-w-0">
                      <div class="text-xs text-cyan-400 font-medium">{{ product.brand }}</div>
                      <div class="text-sm text-white font-medium truncate group-hover:text-cyan-300 transition-colors">{{ product.name }}</div>
                      <div class="text-sm font-bold text-white mt-0.5">¥{{ product.price.toLocaleString() }}</div>
                    </div>
                    <svg class="w-4 h-4 text-gray-600 group-hover:text-cyan-400 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                <button @click="goProducts" class="mt-3 text-xs text-gray-500 hover:text-cyan-400 transition-colors flex items-center gap-1">
                  查看全部产品 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Category Links -->
      <div class="mt-10 flex flex-wrap justify-center gap-3">
        <button
          v-for="cat in categories.slice(1)"
          :key="cat.id"
          @click="goCategory(cat.id)"
          class="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 text-gray-400 hover:border-cyan-500/40 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all text-sm"
        >
          <span>{{ cat.icon }}</span>
          <span>{{ cat.name }}</span>
        </button>
      </div>
    </div>

    <!-- Footer -->
    <footer class="text-center py-6 text-xs text-gray-700">
      © 2025 极客硬件导购 · 专业 · 客观 · 实用
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../store/index.js'
import { categories, products } from '../data/products.js'

const router = useRouter()
const store = useProductStore()

const userInput = ref('')
const showResponse = ref(false)
const responseText = ref('')
const recommendedForUser = ref([])

const examplePrompts = [
  '视频剪辑电脑，预算 8000',
  '游戏主机，预算 15000',
  '轻薄办公笔记本，预算 6000',
  '性价比最高的显卡',
]

function handleSubmit() {
  if (!userInput.value.trim()) return
  // 模拟 AI 响应，后续接入真实机器人
  showResponse.value = true
  responseText.value = `根据你的需求「${userInput.value}」，我为你筛选了以下推荐方案，综合考虑了性能、价格和用户口碑：`
  recommendedForUser.value = products
    .filter(p => p.recommended)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4)
}

function goDetail(id) {
  router.push(`/product/${id}`)
}

function goCategory(catId) {
  store.setCategory(catId)
  router.push('/products')
}

function goProducts() {
  router.push('/products')
}
</script>
