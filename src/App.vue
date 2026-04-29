<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <router-view />
    <!-- Compare Float Bar -->
    <CompareBar />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import CompareBar from './components/CompareBar.vue'
</script>
