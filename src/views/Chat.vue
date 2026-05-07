<template>
  <div class="min-h-screen flex flex-col" style="background: #020510; position: relative; overflow: hidden;">
    <!-- 深空黑底 + 全息网格 -->
    <div class="absolute inset-0 pointer-events-none" style="background-image: linear-gradient(rgba(0,200,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.04) 1px, transparent 1px); background-size: 60px 60px;"></div>
    <!-- 全局光晕 -->
    <div class="absolute pointer-events-none" style="width:800px;height:800px;top:-200px;right:-200px;background:radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);"></div>
    <div class="absolute pointer-events-none" style="width:600px;height:600px;bottom:-100px;left:-100px;background:radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%);"></div>
    <!-- 所有内容 -->
    <div class="relative z-10 flex flex-col min-h-screen">

    <!-- Header -->
    <header class="shrink-0 border-b border-white/8 px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <!-- Geek Logo SVG -->
        <svg width="72" height="32" viewBox="0 0 72 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="geek-grad-h" x1="0" y1="0" x2="72" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#a855f7"/>
            </linearGradient>
          </defs>
          <rect width="72" height="32" rx="8" fill="url(#geek-grad-h)"/>
          <text x="7" y="22" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-size="15" fill="white" letter-spacing="1">GEEK</text>
          <!-- 电路装饰 -->
          <circle cx="66" cy="5" r="1.5" fill="white" opacity="0.7"/>
          <line x1="64.5" y1="5" x2="61" y2="5" stroke="white" stroke-width="1" opacity="0.5"/>
          <circle cx="61" cy="5" r="1" fill="white" opacity="0.5"/>
          <line x1="66" y1="6.5" x2="66" y2="10" stroke="white" stroke-width="1" opacity="0.5"/>
          <circle cx="66" cy="10" r="1" fill="white" opacity="0.5"/>
        </svg>
        <span class="text-white font-semibold text-sm">极客硬件导购</span>
        <span class="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">AI 助手</span>
      </div>
      <button @click="clearChat"
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
        style="color:#67e8f9; border:1px solid rgba(6,182,212,0.35); background:rgba(6,182,212,0.08); box-shadow:0 0 8px rgba(6,182,212,0.1);"
        onmouseover="this.style.background='rgba(6,182,212,0.18)';this.style.boxShadow='0 0 16px rgba(6,182,212,0.3)'"
        onmouseout="this.style.background='rgba(6,182,212,0.08)';this.style.boxShadow='0 0 8px rgba(6,182,212,0.1)'"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        新对话
      </button>
    </header>

    <!-- Messages Area -->
    <div ref="messagesEl" class="flex-1 overflow-y-auto">

      <!-- Welcome Screen -->
      <div v-if="messages.length === 0" class="welcome-screen relative flex flex-col items-center justify-center select-none" style="min-height: calc(100vh - 56px); padding: 48px 16px 40px;">

        <!-- ① 背景层：粒子 + 扫描线 + 光晕 -->
        <div class="absolute inset-0 pointer-events-none overflow-hidden">
          <div class="absolute inset-0" style="background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(56,100,200,0.18) 0%, transparent 70%);"></div>
          <div class="particle-stream s1"></div>
          <div class="particle-stream s2"></div>
          <div class="particle-stream s3"></div>
          <div class="particle-dots"></div>
          <div class="absolute top-0 left-0 right-0 h-px" style="background: linear-gradient(90deg, transparent 0%, rgba(6,182,212,0.6) 50%, transparent 100%); animation: scan-h 6s ease-in-out infinite;"></div>
          <div class="absolute bottom-0 left-0 right-0 h-px" style="background: linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.4) 50%, transparent 100%);"></div>
          <div class="absolute top-0 bottom-0 left-0 w-px" style="background: linear-gradient(180deg, transparent, rgba(6,182,212,0.3), transparent);"></div>
          <div class="absolute top-0 bottom-0 right-0 w-px" style="background: linear-gradient(180deg, transparent, rgba(168,85,247,0.3), transparent);"></div>
          <div class="absolute bottom-0 left-1/2 -translate-x-1/2" style="width:800px;height:160px;background:radial-gradient(ellipse,rgba(6,182,212,0.2) 0%,transparent 70%);filter:blur(24px);"></div>
        </div>

        <!-- HUD 边角状态条 -->
        <div class="hud-corner-tl absolute top-4 left-4 pointer-events-none z-20">
          <div class="flex items-center gap-1.5 mb-1">
            <div class="w-1.5 h-1.5 rounded-full bg-cyan-400" style="animation: hud-blink 2s ease-in-out infinite;"></div>
            <span class="text-xs font-mono" style="color:rgba(6,182,212,0.6); letter-spacing:0.12em;">SYS.ONLINE</span>
          </div>
          <div class="flex gap-1">
            <div class="hud-bar" style="--delay:0s"></div>
            <div class="hud-bar" style="--delay:0.2s"></div>
            <div class="hud-bar" style="--delay:0.4s"></div>
            <div class="hud-bar" style="--delay:0.6s"></div>
            <div class="hud-bar" style="--delay:0.8s"></div>
          </div>
        </div>
        <div class="hud-corner-tr absolute top-4 right-4 pointer-events-none z-20 text-right">
          <div class="flex items-center justify-end gap-1.5 mb-1">
            <span class="text-xs font-mono" style="color:rgba(168,85,247,0.6); letter-spacing:0.12em;">AI.READY</span>
            <div class="w-1.5 h-1.5 rounded-full bg-purple-400" style="animation: hud-blink 2.5s ease-in-out infinite 0.5s;"></div>
          </div>
          <div class="flex justify-end gap-1">
            <div class="hud-bar purple" style="--delay:0.1s"></div>
            <div class="hud-bar purple" style="--delay:0.3s"></div>
            <div class="hud-bar purple" style="--delay:0.5s"></div>
            <div class="hud-bar purple" style="--delay:0.7s"></div>
          </div>
        </div>
        <div class="absolute bottom-4 left-4 pointer-events-none z-20">
          <span class="text-xs font-mono" style="color:rgba(6,182,212,0.3); letter-spacing:0.1em;">VER 2.4.1 · GEEK HARDWARE HUB</span>
        </div>
        <div class="absolute bottom-4 right-4 pointer-events-none z-20">
          <span class="text-xs font-mono" style="color:rgba(168,85,247,0.3); letter-spacing:0.1em;">POWERED BY AI ENGINE</span>
        </div>

        <!-- ② 主标题 -->
        <div class="relative z-10 text-center mb-10">
          <div class="inline-flex items-center gap-2 mb-4 px-4 py-1 rounded-full" style="border:1px solid rgba(6,182,212,0.3); background:rgba(6,182,212,0.05);">
            <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span class="text-xs tracking-widest" style="color:#67e8f9;">SYSTEM ONLINE · AI READY</span>
          </div>
          <h1 class="glow-title font-black tracking-widest mb-3" style="font-size: clamp(1.8rem, 4.5vw, 3.2rem); line-height:1.15;">
            极客硬件中枢 · AI配置终端
          </h1>
          <div class="flex items-center justify-center gap-4">
            <div class="h-px flex-1 max-w-24" style="background:linear-gradient(to right,transparent,rgba(6,182,212,0.6))"></div>
            <p class="text-sm tracking-widest font-light" style="color:rgba(125,211,252,0.8);">一键匹配电脑 / 主机最优配置</p>
            <div class="h-px flex-1 max-w-24" style="background:linear-gradient(to left,transparent,rgba(6,182,212,0.6))"></div>
          </div>
        </div>

        <!-- ③ 4宫格卡片 -->
        <div class="relative z-10 w-full max-w-5xl">
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <button
              v-for="card in scenarioCards"
              :key="card.title"
              @click="handleCardClick($event, card.prompt)"
              class="neo-card group relative flex flex-col cursor-pointer text-left"
              style="min-height: 260px; border-radius: 14px; overflow: hidden;"
            >
              <!-- 玻璃拟态底 -->
              <div class="absolute inset-0" :style="`background: linear-gradient(145deg, ${card.glassBg1}, ${card.glassBg2}); backdrop-filter: blur(16px);`"></div>
              <!-- 底部光雾阴影（立体感） -->
              <div class="absolute -bottom-4 left-4 right-4 h-8 rounded-full blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500"
                :style="`background: ${card.neon}; filter: blur(16px);`"></div>
              <!-- 霓虹渐变边框 -->
              <div class="absolute inset-0 neo-border" style="border-radius:14px;"
                :style="`--neon:${card.neon}; border: 1px solid ${card.neon}45;
                  box-shadow: 0 0 16px ${card.neon}25, inset 0 0 16px ${card.neon}08;`"></div>
              <!-- 顶部扫描光线 -->
              <div class="absolute top-0 left-0 right-0 h-px"
                :style="`background: linear-gradient(90deg, transparent 0%, ${card.neon}cc 50%, transparent 100%);`"></div>
              <!-- HUD 四角 -->
              <div class="corner tl" :style="`--c:${card.neon}`"></div>
              <div class="corner tr" :style="`--c:${card.neon}`"></div>
              <div class="corner bl" :style="`--c:${card.neon}`"></div>
              <div class="corner br" :style="`--c:${card.neon}`"></div>
              <!-- hover 呼吸光晕 -->
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                :style="`background: radial-gradient(circle at 50% 40%, ${card.neon}18 0%, transparent 65%);`"></div>
              <!-- 点击波纹容器 -->
              <div class="ripple-container absolute inset-0 overflow-hidden rounded-[14px] pointer-events-none"></div>

              <!-- 内容 -->
              <div class="relative z-10 flex flex-col h-full p-5">
                <!-- 标题行 -->
                <div class="flex items-center justify-between mb-4">
                  <span class="font-bold text-white text-sm tracking-wide leading-tight"
                    :style="`text-shadow: 0 0 16px ${card.neon}90;`">{{ card.title }}</span>
                  <span class="text-xs px-1.5 py-0.5 rounded font-mono"
                    :style="`color:${card.neon}; border:1px solid ${card.neon}40; background:${card.neon}10;`">
                    {{ card.tag }}
                  </span>
                </div>

                <!-- 全息线框图标 -->
                <div class="flex-1 flex items-center justify-center mb-4">
                  <div class="holo-icon" :style="`--neon:${card.neon};`">
                    <svg :viewBox="card.svgView" class="w-16 h-16" fill="none" :stroke="card.neon" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"
                      :style="`filter: drop-shadow(0 0 6px ${card.neon}) drop-shadow(0 0 12px ${card.neon}60);`">
                      <path v-for="(d,i) in card.svgPaths" :key="i" :d="d"/>
                    </svg>
                  </div>
                </div>

                <!-- 数据区 -->
                <div class="flex-1 space-y-1.5">
                  <div v-for="stat in card.stats" :key="stat.label" class="flex justify-between items-center">
                    <span class="text-xs" style="color:rgba(255,255,255,0.35);">{{ stat.label }}</span>
                    <span class="text-xs font-mono font-bold" :style="`color:${card.neon};`">{{ stat.value }}</span>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        <!-- ④ 流光按钮 -->
        <div class="relative z-10 mt-10">
          <button @click="focusInput" class="launch-btn relative px-12 py-3.5 font-bold text-white tracking-widest text-sm rounded-full overflow-hidden">
            <span class="relative z-10">启动 AI 配置演算</span>
          </button>
        </div>

        <!-- ⑤ 霓虹输入框 -->
        <div class="relative z-10 w-full max-w-2xl mt-6">
          <div class="neon-input-wrap relative flex items-end gap-2 rounded-2xl px-5 py-3.5">
            <textarea
              v-model="inputText"
              @keydown.enter.exact.prevent="handleSend"
              placeholder="描述你的需求，例如：游戏主机预算 10000 元..."
              rows="1"
              class="flex-1 bg-transparent text-white text-sm resize-none focus:outline-none leading-relaxed max-h-32"
              style="field-sizing: content; color: rgba(255,255,255,0.9);"
            ></textarea>
            <button @click="handleSend" :disabled="!inputText.trim() || isLoading"
              class="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300"
              :style="inputText.trim() && !isLoading
                ? 'background:linear-gradient(135deg,#06b6d4,#a855f7); box-shadow:0 0 16px rgba(6,182,212,0.5);'
                : 'background:rgba(255,255,255,0.05); color:rgba(255,255,255,0.2);'">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
              </svg>
            </button>
          </div>
          <p class="text-xs text-center mt-2" style="color:rgba(6,182,212,0.3); letter-spacing:0.1em;">Enter 发送 · Shift+Enter 换行</p>
        </div>

      </div>

      <!-- Message List -->
      <template v-else>
        <div class="px-4 py-6 space-y-6">
        <div v-for="msg in messages" :key="msg.id" class="flex gap-3 max-w-3xl mx-auto w-full"
          :class="msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'">

          <!-- Avatar -->
          <div class="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm overflow-hidden"
            :class="msg.role === 'user' ? 'bg-white/10 text-gray-300' : ''">
            <span v-if="msg.role === 'user'" class="text-xs font-medium">你</span>
            <!-- Geek AI 头像，思考时动画 -->
            <div v-else class="geek-avatar w-full h-full flex items-center justify-center relative"
              :class="{ 'is-thinking': loadingMsgId === msg.id || msg.isThinking }">              <span class="geek-avatar-text">Geek</span>
            </div>
          </div>

          <!-- Bubble -->
          <div class="flex flex-col gap-2 max-w-[85%]" :class="msg.role === 'user' ? 'items-end' : 'items-start'">
            <!-- Text -->
            <div class="px-4 py-3 rounded-2xl text-sm leading-relaxed"
              :class="msg.role === 'user'
                ? 'bg-cyan-600 text-white rounded-tr-sm'
                : msg.error
                  ? 'bg-red-500/10 border border-red-500/20 text-red-400 rounded-tl-sm'
                  : 'border border-white/15 text-gray-200 rounded-tl-sm'"
              :style="msg.role !== 'user' && !msg.error ? 'background: rgba(6,182,212,0.08); min-height: 48px;' : ''">

              <!-- 用户消息 -->
              <span v-if="msg.role === 'user'">{{ msg.text }}</span>

              <!-- AI 消息 -->
              <template v-else>
                <!-- 等待阶段：没有任何内容时显示思考动画 -->
                <div v-if="!msg.thinking && !msg.text && !msg.error"
                  style="display:flex;align-items:center;gap:10px;padding:2px 0;">
                  <span style="display:flex;gap:4px;">
                    <span class="thinking-dot" style="animation-delay:0ms"></span>
                    <span class="thinking-dot" style="animation-delay:150ms"></span>
                    <span class="thinking-dot" style="animation-delay:300ms"></span>
                  </span>
                  <span style="color:#67e8f9;font-size:0.875rem;font-family:monospace;text-shadow:0 0 8px #22d3ee;">正在思考中{{ thinkingDots }}</span>
                </div>
                <!-- 思考过程 -->
                <div v-if="msg.thinking" class="thinking-block mb-3">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <span class="thinking-dot-small" v-if="msg.isThinking"></span>
                    <span style="color:#a78bfa;font-size:0.75rem;font-family:monospace;">{{ msg.isThinking ? '正在思考中...' : '◆ 思考完成' }}</span>
                    <span v-if="!msg.isThinking" style="color:#6b7280;font-size:0.7rem;cursor:pointer;" @click="toggleThinking(msg.id)">{{ expandedThinking.has(msg.id) ? '收起' : '展开' }}</span>
                  </div>
                  <div v-if="msg.isThinking" style="color:rgba(167,139,250,0.65);font-size:0.78rem;max-height:140px;overflow-y:auto;line-height:1.7;white-space:pre-wrap;word-break:break-all;">{{ msg.thinking }}</div>
                  <div v-else-if="expandedThinking.has(msg.id)" class="thinking-content prose-ai" v-html="renderMarkdown(msg.thinking)"></div>
                </div>
                <!-- 正文 -->
                <div v-if="msg.text" class="prose-ai" v-html="renderMarkdown(msg.text)"></div>
                <!-- 错误 -->
                <span v-if="msg.error">{{ msg.text }}</span>
              </template>
            </div>

            <!-- Product Cards (AI message only) -->
            <div v-if="msg.products && msg.products.length > 0" class="w-full space-y-2">
              <div
                v-for="product in msg.products"
                :key="product.id"
                class="flex items-center gap-3 p-3 rounded-xl bg-white/4 border border-white/8 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all cursor-pointer group"
                @click="toggleProductDetail(msg.id, product.id)"
              >
                <img :src="product.image" :alt="product.name"
                  class="w-14 h-14 rounded-lg object-cover bg-gray-800 shrink-0" />
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 mb-0.5">
                    <span class="text-xs text-cyan-400 font-medium">{{ product.brand }}</span>
                    <span v-if="product.recommended" class="text-xs px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">推荐</span>
                  </div>
                  <div class="text-sm text-white font-medium truncate group-hover:text-cyan-300 transition-colors">{{ product.name }}</div>
                  <div class="flex items-center gap-2 mt-1">
                    <span class="text-sm font-bold text-white">¥{{ product.price.toLocaleString() }}</span>
                    <span v-if="product.originalPrice > product.price" class="text-xs text-gray-500 line-through">¥{{ product.originalPrice.toLocaleString() }}</span>
                    <span class="flex items-center gap-0.5 text-xs text-amber-400">
                      ★ {{ product.rating }}
                    </span>
                  </div>
                </div>
                <svg class="w-4 h-4 text-gray-600 group-hover:text-cyan-400 transition-all shrink-0"
                  :class="expandedProduct === `${msg.id}-${product.id}` ? 'rotate-90' : ''"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>

              <!-- Expanded Product Detail (inline) -->
              <Transition name="expand">
                <div v-if="expandedProduct && expandedProduct.startsWith(msg.id + '-')"
                  class="rounded-xl bg-white/4 border border-white/8 overflow-hidden">
                  <template v-for="product in msg.products" :key="product.id">
                    <div v-if="expandedProduct === `${msg.id}-${product.id}`" class="p-4">
                      <div class="grid grid-cols-2 gap-x-6 gap-y-1.5 mb-4">
                        <div v-for="(val, key) in product.specs" :key="key" class="flex justify-between text-xs border-b border-white/5 pb-1.5">
                          <span class="text-gray-500">{{ key }}</span>
                          <span class="text-gray-300 font-medium">{{ val }}</span>
                        </div>
                      </div>
                      <div class="flex gap-4">
                        <div class="flex-1">
                          <div class="text-xs text-green-400 font-medium mb-1">优点</div>
                          <div v-for="pro in product.pros" :key="pro" class="text-xs text-gray-400 flex items-start gap-1 mb-0.5">
                            <span class="text-green-500 shrink-0">✓</span>{{ pro }}
                          </div>
                        </div>
                        <div class="flex-1">
                          <div class="text-xs text-red-400 font-medium mb-1">缺点</div>
                          <div v-for="con in product.cons" :key="con" class="text-xs text-gray-400 flex items-start gap-1 mb-0.5">
                            <span class="text-red-500 shrink-0">✗</span>{{ con }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>
                </div>
              </Transition>
            </div>

            <!-- Follow-up suggestions -->
            <div v-if="msg.suggestions && msg.suggestions.length > 0" class="flex flex-wrap gap-2">
              <button
                v-for="s in msg.suggestions"
                :key="s"
                @click="sendMessage(s)"
                class="text-xs px-3 py-1.5 rounded-full border border-white/10 text-gray-400 hover:border-cyan-500/40 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all"
              >
                {{ s }}
              </button>
            </div>
          </div>
        </div>
        </div><!-- end message list wrapper -->
      </template>
    </div>

    <!-- Input Area: 只在有消息时显示底部固定输入框 -->
    <div v-if="messages.length > 0" class="shrink-0 border-t border-white/8 px-4 py-4 bg-gray-950">
      <div class="max-w-3xl mx-auto">
        <div class="relative flex items-end gap-2 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-cyan-500/40 transition-colors">
          <textarea
            ref="inputEl"
            v-model="inputText"
            @keydown.enter.exact.prevent="handleSend"
            placeholder="描述你的需求，例如：游戏主机预算 10000 元..."
            rows="1"
            class="flex-1 bg-transparent text-white text-sm placeholder-gray-600 resize-none focus:outline-none leading-relaxed max-h-32"
            style="field-sizing: content;"
          ></textarea>
          <button
            @click="handleSend"
            :disabled="!inputText.trim() || isLoading"
            class="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all"
            :class="inputText.trim() && !isLoading
              ? 'bg-gradient-to-br from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40'
              : 'bg-white/5 text-gray-600 cursor-not-allowed'"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
        <p class="text-xs text-gray-700 text-center mt-2">Enter 发送 · Shift+Enter 换行</p>
      </div>
    </div>

  </div><!-- end z-10 wrapper -->
  </div><!-- end bg wrapper -->
</template>

<script setup>
import { ref, nextTick, computed } from 'vue'
import { marked } from 'marked'

// 配置 marked：换行符转 <br>，链接新窗口打开
marked.setOptions({ breaks: true, gfm: true })

function renderMarkdown(text) {
  if (!text) return ''
  // 过滤掉 <thinking>...</thinking> 标签内容
  const cleaned = text.replace(/<thinking>[\s\S]*?<\/thinking>/g, '').trim()
  return marked.parse(cleaned)
}

const messagesEl = ref(null)
const inputEl = ref(null)
const inputText = ref('')
const isLoading = ref(false)
const expandedProduct = ref(null)
const messages = ref([])
let msgIdCounter = 0

// 单独追踪哪条消息正在加载，避免响应式问题
const loadingMsgId = ref(null)

// 思考中打点动画
const thinkingDots = ref('')
let thinkingTimer = null
function startThinking() {
  const frames = ['', '.', '..', '...', '....', '.....', '......']
  let i = 0
  thinkingTimer = setInterval(() => {
    thinkingDots.value = frames[i % frames.length]
    i++
  }, 300)
}
function stopThinking() {
  clearInterval(thinkingTimer)
  thinkingDots.value = ''
}

// ============================================================
// Dify 智能体配置
// 如需修改接入地址或密钥，只改这里即可
// ============================================================
const DIFY_API_URL = 'http://192.168.11.41/v1/chat-messages'
const DIFY_API_KEY = 'app-N1pxXkosZcst5MrgZYP0qwbJ'

// conversation_id 用于保持多轮对话上下文
// Dify 首次请求传空字符串，后续传返回的 conversation_id
let conversationId = ''
// ============================================================

const examplePrompts = [
  { icon: '🎮', text: '游戏主机，预算 10000 元', sub: '高帧率，畅玩 3A 大作' },
  { icon: '🎬', text: '视频剪辑工作站，预算 15000', sub: '4K 剪辑，渲染快' },
  { icon: '💼', text: '轻薄办公笔记本，预算 6000', sub: '续航长，便携出行' },
  { icon: '💰', text: '性价比最高的整机配置', sub: '预算有限，效果最大化' },
]

const scenarioCards = [
  {
    title: '游戏主机配置',
    tag: 'GAMING',
    desc: '发烧级性能/4K游戏畅玩',
    prompt: '我想组一台游戏主机，预算 10000 元，要能畅玩 4K 游戏',
    glassBg1: 'rgba(4,20,60,0.75)',
    glassBg2: 'rgba(6,30,90,0.55)',
    neon: '#22d3ee',
    perf: 95,
    svgView: '0 0 48 48',
    svgPaths: [
      'M4 8h40v28H4z', 'M16 36v4', 'M32 36v4', 'M12 40h24',
      'M8 12h32v20H8z', 'M20 22h8', 'M24 18v8',
    ],
    stats: [{ label: 'GPU', value: 'RTX 4080' }, { label: '帧率', value: '240FPS' }],
  },
  {
    title: '设计剪辑配置',
    tag: 'CREATOR',
    desc: '专业级显卡/多轨剪辑不卡顿',
    prompt: '我需要一台视频剪辑工作站，预算 15000，要求 4K 剪辑流畅',
    glassBg1: 'rgba(25,8,60,0.75)',
    glassBg2: 'rgba(50,15,100,0.55)',
    neon: '#a78bfa',
    perf: 88,
    svgView: '0 0 48 48',
    svgPaths: [
      'M8 6h32v36H8z', 'M14 14h20', 'M14 20h20', 'M14 26h12',
      'M30 30l8 8', 'M34 30h4v4',
    ],
    stats: [{ label: '内存', value: '64GB' }, { label: '渲染', value: '4K/60fps' }],
  },
  {
    title: '办公轻薄配置',
    tag: 'OFFICE',
    desc: '超轻机身/12小时续航',
    prompt: '推荐一台轻薄办公笔记本，预算 6000，要求续航长、便携',
    glassBg1: 'rgba(4,25,40,0.75)',
    glassBg2: 'rgba(6,40,60,0.55)',
    neon: '#67e8f9',
    perf: 72,
    svgView: '0 0 48 48',
    svgPaths: [
      'M6 12h36v24H6z', 'M2 36h44', 'M18 36l-2 4h12l-2-4',
      'M10 18h28', 'M10 24h20',
    ],
    stats: [{ label: '静音', value: '<30dBA' }, { label: '低功耗', value: '<300w' }],
  },
  {
    title: '自定义AI配机',
    tag: 'CUSTOM',
    desc: '高性价比/日常使用无压力',
    prompt: '帮我选一套性价比最高的整机配置，预算 5000 元以内',
    glassBg1: 'rgba(40,15,4,0.75)',
    glassBg2: 'rgba(70,25,6,0.55)',
    neon: '#fb923c',
    perf: 80,
    svgView: '0 0 48 48',
    svgPaths: [
      'M24 4l6 14h14l-11 9 4 14-13-9-13 9 4-14L4 18h14z',
    ],
    stats: [{ label: 'GPU', value: 'RX 7800XT' }, { label: '性价比', value: '极高' }],
  },
]

function scrollToBottom() {
  nextTick(() => {
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    }
  })
}

function toggleProductDetail(msgId, productId) {
  const key = `${msgId}-${productId}`
  expandedProduct.value = expandedProduct.value === key ? null : key
}

async function sendMessage(text) {
  if (!text.trim() || isLoading.value) return
  inputText.value = ''
  isLoading.value = true

  // 添加用户消息
  messages.value.push({
    id: ++msgIdCounter,
    role: 'user',
    text: text.trim(),
  })
  scrollToBottom()

  // 添加 AI 加载中占位消息
  const aiMsgId = ++msgIdCounter
  messages.value.push({
    id: aiMsgId,
    role: 'ai',
    text: '',
    thinking: '',      // 思考过程单独存
    isThinking: false, // 当前是否在思考阶段
    loading: true,
  })
  loadingMsgId.value = aiMsgId
  scrollToBottom()

  // 用索引操作确保 Vue 响应式追踪
  const getAiMsgIndex = () => messages.value.findIndex(m => m.id === aiMsgId)
  const aiMsg = messages.value[getAiMsgIndex()]

  try {
    startThinking()
    // ============================================================
    // 接入 Dify 智能体（流式 SSE 模式）
    // Dify 文档：https://docs.dify.ai/api-reference/chat-messages
    // ============================================================
    const response = await fetch(DIFY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Dify Bearer Token 鉴权
        'Authorization': `Bearer ${DIFY_API_KEY}`,
      },
      body: JSON.stringify({
        inputs: {},                  // 工作流变量，如有额外输入字段在此填写
        query: text.trim(),          // 用户本轮输入
        response_mode: 'streaming',  // 流式输出，逐字显示
        conversation_id: conversationId, // 多轮对话 ID，首次为空
        user: 'hardware-guide-user', // 用户标识，可自定义
      }),
    })

    if (!response.ok) {
      throw new Error(`请求失败：${response.status} ${response.statusText}`)
    }

    // 处理 SSE 流式响应
    const reader = response.body.getReader()
    const decoder = new TextDecoder('utf-8')
    let buffer = ''

    // 关闭加载动画，开始流式填充文字
    loadingMsgId.value = null
    const idx = getAiMsgIndex()
    if (idx > -1) {
      messages.value[idx] = { ...messages.value[idx], loading: false, text: '', thinking: '', isThinking: false }
    }
    stopThinking()
    // 流式开始，初始化消息状态（保留 loadingMsgId 直到正文开始输出）
    const idx0 = getAiMsgIndex()
    if (idx0 > -1) {
      messages.value[idx0] = { ...messages.value[idx0], loading: false, text: '', thinking: '', isThinking: false }
    }
    stopThinking()

    // 用于累积原始文本，解析 thinking 标签
    let rawBuffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      rawBuffer += decoder.decode(value, { stream: true })
      const lines = rawBuffer.split('\n')
      rawBuffer = lines.pop()

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        const jsonStr = line.slice(6).trim()
        if (!jsonStr || jsonStr === '[DONE]') continue

        try {
          const data = JSON.parse(jsonStr)

          if (data.conversation_id) {
            conversationId = data.conversation_id
          }

          if (data.event === 'message' && data.answer) {
            const chunk = data.answer
            const i = getAiMsgIndex()
            if (i === -1) continue

            const msg = messages.value[i]
            let newThinking = msg.thinking
            let newText = msg.text
            let newIsThinking = msg.isThinking

            // 把 chunk 追加到临时 buffer，解析 thinking 标签
            let combined = (newIsThinking ? '<thinking>' + newThinking : newText) + chunk

            if (combined.includes('<thinking>') && !combined.includes('</thinking>')) {
              // 进入思考阶段
              newIsThinking = true
              newThinking = combined.replace('<thinking>', '')
            } else if (combined.includes('</thinking>')) {
              // 思考结束
              newIsThinking = false
              const parts = combined.split('</thinking>')
              newThinking = parts[0].replace('<thinking>', '')
              newText = parts[1] || ''
              // 思考完成后默认展开，让用户能看到思考内容
              nextTick(() => {
                const s = new Set(expandedThinking.value)
                s.add(aiMsgId)
                expandedThinking.value = s
              })
            } else if (newIsThinking) {
              newThinking = combined.replace('<thinking>', '')
            } else {
              newText = combined
              // 正文开始输出时才清除 loading 状态
              if (loadingMsgId.value === aiMsgId) {
                loadingMsgId.value = null
              }
            }

            messages.value[i] = { ...msg, thinking: newThinking, text: newText, isThinking: newIsThinking }
            scrollToBottom()
          }

          if (data.event === 'error') {
            throw new Error(data.message || 'Dify 返回错误')
          }
        } catch (parseErr) {
          // 忽略非 JSON 行
        }
      }
    }
    // ============================================================
    // END 接入 Dify
    // ============================================================

  } catch (err) {
    stopThinking()
    loadingMsgId.value = null
    const idx = getAiMsgIndex()
    if (idx > -1) {
      messages.value[idx] = {
        ...messages.value[idx],
        loading: false,
        text: `连接失败：${err.message}。请检查网络或 Dify 服务是否正常。`,
        error: true,
      }
    }
    console.error('[Dify] 请求出错：', err)
  }

  isLoading.value = false
  scrollToBottom()
}

function handleSend() {
  sendMessage(inputText.value)
}

function clearChat() {
  messages.value = []
  expandedProduct.value = null
  inputText.value = ''
  conversationId = ''
}

// 思考过程展开/收起
const expandedThinking = ref(new Set())
function toggleThinking(msgId) {
  const s = new Set(expandedThinking.value)
  s.has(msgId) ? s.delete(msgId) : s.add(msgId)
  expandedThinking.value = s
}
function getThinking(text) {
  if (!text) return ''
  const m = text.match(/<thinking>([\s\S]*?)<\/thinking>/)
  return m ? m[1].trim() : ''
}

function focusInput() {
  nextTick(() => {
    const el = document.querySelector('textarea')
    if (el) el.focus()
  })
}

// 卡片点击波纹扩散
function handleCardClick(e, prompt) {
  const btn = e.currentTarget
  const container = btn.querySelector('.ripple-container')
  if (!container) { sendMessage(prompt); return }
  const rect = btn.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const ripple = document.createElement('span')
  ripple.className = 'ripple-wave'
  ripple.style.cssText = `left:${x}px;top:${y}px;`
  container.appendChild(ripple)
  ripple.addEventListener('animationend', () => ripple.remove())
  sendMessage(prompt)
}
</script>

<style scoped>
/* ===== Geek AI 头像 ===== */
.geek-avatar {
  background: linear-gradient(135deg, #22d3ee 0%, #818cf8 50%, #a855f7 100%);
  background-size: 200% 200%;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(99,102,241,0.4);
  transition: box-shadow 0.3s;
}
.geek-avatar-text {
  font-size: 0.5rem;
  font-weight: 900;
  color: white;
  letter-spacing: 0.05em;
  font-family: 'Arial Black', Arial, sans-serif;
  text-shadow: 0 0 8px rgba(255,255,255,0.6);
  position: relative;
  z-index: 1;
}
/* 思考时：渐变流动 + 外发光脉冲 */
.geek-avatar.is-thinking {
  animation: avatar-think 2s linear infinite, avatar-glow 1.5s ease-in-out infinite;
}
@keyframes avatar-think {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes avatar-glow {
  0%,100% { box-shadow: 0 0 8px rgba(34,211,238,0.5), 0 0 16px rgba(168,85,247,0.3); }
  50%      { box-shadow: 0 0 20px rgba(34,211,238,0.9), 0 0 40px rgba(168,85,247,0.6), 0 0 60px rgba(99,102,241,0.3); }
}

/* ===== 思考过程块 ===== */
.thinking-block {
  border-left: 2px solid rgba(167,139,250,0.4);
  padding-left: 12px;
  margin-bottom: 12px;
}
.thinking-content {
  font-size: 0.78rem;
  color: rgba(255,255,255,0.4);
  max-height: 200px;
  overflow-y: auto;
}

/* ===== 思考中打点动画 ===== */
.thinking-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22d3ee;
  box-shadow: 0 0 8px #22d3ee;
  animation: thinking-bounce 1s ease-in-out infinite;
}
@keyframes thinking-bounce {
  0%, 100% { transform: translateY(0); opacity: 1; }
  50%       { transform: translateY(-6px); opacity: 0.5; }
}

/* ===== HUD 边角状态条 ===== */
@keyframes hud-blink {
  0%,100% { opacity:1; box-shadow:0 0 4px #22d3ee; }
  50%      { opacity:0.3; box-shadow:none; }
}
.hud-bar {
  width: 3px; height: 10px; border-radius: 2px;
  background: rgba(6,182,212,0.5);
  animation: hud-bar-pulse 1.6s ease-in-out infinite var(--delay,0s);
}
.hud-bar.purple {
  background: rgba(168,85,247,0.5);
}
@keyframes hud-bar-pulse {
  0%,100% { height:6px; opacity:0.4; }
  50%      { height:14px; opacity:1; }
}

/* ===== 数据脉冲闪烁 ===== */
.data-flicker {
  animation: data-flicker 4s ease-in-out infinite;
}
@keyframes data-flicker {
  0%,90%,100% { opacity:1; }
  92%          { opacity:0.4; }
  94%          { opacity:1; }
  96%          { opacity:0.6; }
  98%          { opacity:1; }
}

/* ===== 环形进度脉冲 ===== */
@keyframes ring-pulse {
  0%,100% { opacity:1; }
  50%      { opacity:0.65; }
}

/* ===== 点击波纹 ===== */
.ripple-wave {
  position: absolute;
  width: 8px; height: 8px;
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(0);
  background: rgba(255,255,255,0.25);
  animation: ripple-expand 0.6s ease-out forwards;
  pointer-events: none;
}
@keyframes ripple-expand {
  to { transform: translate(-50%,-50%) scale(30); opacity: 0; }
}
.glow-title {
  background: linear-gradient(90deg, #e0f2fe 0%, #7dd3fc 35%, #c4b5fd 70%, #e0f2fe 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 20px rgba(125,211,252,0.5));
  animation: title-glow 4s ease-in-out infinite alternate;
}
@keyframes title-glow {
  from { filter: drop-shadow(0 0 16px rgba(125,211,252,0.4)); }
  to   { filter: drop-shadow(0 0 32px rgba(196,181,253,0.6)); }
}

/* ===== HUD 扫描线动画 ===== */
@keyframes scan-h {
  0%,100% { opacity: 0.4; transform: scaleX(0.6); }
  50%      { opacity: 1;   transform: scaleX(1); }
}

/* ===== 粒子流光 ===== */
.particle-stream {
  position: absolute;
  border-radius: 50%;
  animation: stream-flow 10s ease-in-out infinite;
}
.s1 { width:1000px;height:180px;top:8%;right:-20%;
  background:linear-gradient(90deg,transparent,rgba(99,102,241,0.55),rgba(6,182,212,0.7),transparent);
  filter:blur(28px);opacity:0.65;animation-delay:0s; }
.s2 { width:800px;height:140px;top:22%;right:-8%;
  background:linear-gradient(90deg,transparent,rgba(168,85,247,0.5),rgba(99,102,241,0.55),transparent);
  filter:blur(36px);opacity:0.55;animation-delay:-3.5s; }
.s3 { width:600px;height:120px;top:38%;right:4%;
  background:linear-gradient(90deg,transparent,rgba(6,182,212,0.4),rgba(168,85,247,0.4),transparent);
  filter:blur(44px);opacity:0.45;animation-delay:-7s; }
@keyframes stream-flow {
  0%,100% { transform:translateY(0) scaleX(1); opacity:0.55; }
  50%      { transform:translateY(-24px) scaleX(1.06); opacity:0.85; }
}

/* ===== 粒子点阵 ===== */
.particle-dots {
  position:absolute;inset:0;
  background-image:radial-gradient(circle,rgba(6,182,212,0.55) 1px,transparent 1px);
  background-size:44px 44px;
  opacity:0.22;
}

/* ===== 卡片 ===== */
.neo-card {
  transition: transform 0.35s cubic-bezier(.22,.68,0,1.2), box-shadow 0.35s ease;
}
.neo-card:hover {
  transform: translateY(-6px) scale(1.025);
}
.neo-card:hover .neo-border {
  box-shadow: 0 0 32px var(--neon,#22d3ee), 0 0 64px var(--neon,#22d3ee)40, inset 0 0 24px var(--neon,#22d3ee)12 !important;
  border-color: var(--neon,#22d3ee)90 !important;
}

/* HUD 四角 */
.corner { position:absolute; width:18px; height:18px; }
.corner.tl { top:0;left:0;  border-top:2px solid var(--c); border-left:2px solid var(--c); }
.corner.tr { top:0;right:0; border-top:2px solid var(--c); border-right:2px solid var(--c); }
.corner.bl { bottom:0;left:0;  border-bottom:2px solid var(--c); border-left:2px solid var(--c); }
.corner.br { bottom:0;right:0; border-bottom:2px solid var(--c); border-right:2px solid var(--c); }

/* 全息图标呼吸 */
.holo-icon svg {
  animation: holo-pulse 3s ease-in-out infinite;
}
@keyframes holo-pulse {
  0%,100% { opacity:0.8; }
  50%      { opacity:1; filter: drop-shadow(0 0 10px var(--neon)) drop-shadow(0 0 20px var(--neon)); }
}

/* ===== 流光按钮 ===== */
.launch-btn {
  background: linear-gradient(90deg, #4f46e5, #7c3aed, #a855f7, #7c3aed, #4f46e5);
  background-size: 300% 100%;
  animation: btn-flow 4s linear infinite;
  box-shadow: 0 0 24px rgba(168,85,247,0.5), 0 0 48px rgba(99,102,241,0.3);
  transition: box-shadow 0.3s, transform 0.2s;
}
.launch-btn:hover {
  box-shadow: 0 0 48px rgba(168,85,247,0.9), 0 0 96px rgba(99,102,241,0.6), 0 0 160px rgba(168,85,247,0.3);
  transform: scale(1.04);
}
.launch-btn:active {
  transform: scale(0.97);
}
@keyframes btn-flow {
  0%   { background-position: 0% 50%; }
  100% { background-position: 300% 50%; }
}

/* ===== 霓虹输入框 ===== */
.neon-input-wrap {
  background: rgba(6,182,212,0.04);
  border: 1px solid rgba(6,182,212,0.28);
  box-shadow: 0 0 20px rgba(6,182,212,0.08), inset 0 0 20px rgba(6,182,212,0.04);
  transition: border-color 0.3s, box-shadow 0.3s;
}
.neon-input-wrap:focus-within {
  border-color: rgba(6,182,212,0.6);
  box-shadow: 0 0 32px rgba(6,182,212,0.2), inset 0 0 24px rgba(6,182,212,0.06);
}
.neon-input-wrap textarea::placeholder { color: rgba(255,255,255,0.2); }

/* ===== 对话气泡 expand ===== */
.expand-enter-active, .expand-leave-active {
  transition: all 0.25s ease; overflow: hidden;
}
.expand-enter-from, .expand-leave-to { opacity:0; max-height:0; }
.expand-enter-to, .expand-leave-from { opacity:1; max-height:600px; }

/* AI 回复 Markdown 样式 */
.prose-ai {
  line-height: 1.75;
  color: #d1d5db;
}
.prose-ai :deep(h1),
.prose-ai :deep(h2),
.prose-ai :deep(h3) {
  color: #f9fafb;
  font-weight: 700;
  margin: 1em 0 0.4em;
  line-height: 1.3;
}
.prose-ai :deep(h1) { font-size: 1.1em; }
.prose-ai :deep(h2) { font-size: 1.05em; }
.prose-ai :deep(h3) { font-size: 1em; color: #a5f3fc; }
.prose-ai :deep(p) {
  margin: 0.5em 0;
}
.prose-ai :deep(ul),
.prose-ai :deep(ol) {
  padding-left: 1.4em;
  margin: 0.5em 0;
}
.prose-ai :deep(ul) { list-style-type: disc; }
.prose-ai :deep(ol) { list-style-type: decimal; }
.prose-ai :deep(li) {
  margin: 0.25em 0;
  color: #d1d5db;
}
.prose-ai :deep(li::marker) { color: #22d3ee; }
.prose-ai :deep(strong) {
  color: #f9fafb;
  font-weight: 600;
}
.prose-ai :deep(em) {
  color: #a5f3fc;
  font-style: italic;
}
.prose-ai :deep(code) {
  background: rgba(255,255,255,0.08);
  color: #a5f3fc;
  padding: 0.15em 0.4em;
  border-radius: 4px;
  font-size: 0.85em;
  font-family: 'Fira Code', 'Cascadia Code', monospace;
}
.prose-ai :deep(pre) {
  background: rgba(0,0,0,0.4);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px;
  padding: 1em;
  overflow-x: auto;
  margin: 0.75em 0;
}
.prose-ai :deep(pre code) {
  background: none;
  padding: 0;
  color: #e2e8f0;
  font-size: 0.82em;
}
.prose-ai :deep(blockquote) {
  border-left: 3px solid #22d3ee;
  padding-left: 1em;
  margin: 0.75em 0;
  color: #9ca3af;
  font-style: italic;
}
.prose-ai :deep(hr) {
  border: none;
  border-top: 1px solid rgba(255,255,255,0.08);
  margin: 1em 0;
}
.prose-ai :deep(a) {
  color: #22d3ee;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.prose-ai :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 0.75em 0;
  font-size: 0.85em;
}
.prose-ai :deep(th) {
  background: rgba(255,255,255,0.06);
  color: #f9fafb;
  font-weight: 600;
  padding: 0.5em 0.75em;
  border: 1px solid rgba(255,255,255,0.1);
  text-align: left;
}
.prose-ai :deep(td) {
  padding: 0.4em 0.75em;
  border: 1px solid rgba(255,255,255,0.06);
  color: #d1d5db;
}
.prose-ai :deep(tr:nth-child(even) td) {
  background: rgba(255,255,255,0.02);
}
/* 首尾 margin 清零 */
.prose-ai :deep(> *:first-child) { margin-top: 0; }
.prose-ai :deep(> *:last-child) { margin-bottom: 0; }
</style>
