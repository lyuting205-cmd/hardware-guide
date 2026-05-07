import { createRouter, createWebHashHistory } from 'vue-router'
import Chat from '../views/Chat.vue'

const routes = [
  { path: '/', component: Chat },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
