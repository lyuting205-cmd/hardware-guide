import { defineStore } from 'pinia'
import { products } from '../data/products.js'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: products,
    compareList: [], // max 4 items
    searchQuery: '',
    selectedCategory: 'all',
    priceRange: [0, 20000],
    sortBy: 'recommended',
    selectedBrands: [],
  }),

  getters: {
    filteredProducts: (state) => {
      let result = [...state.products]

      // Category filter
      if (state.selectedCategory !== 'all') {
        result = result.filter(p => p.category === state.selectedCategory)
      }

      // Search filter
      if (state.searchQuery.trim()) {
        const q = state.searchQuery.toLowerCase()
        result = result.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some(t => t.toLowerCase().includes(q))
        )
      }

      // Price filter
      result = result.filter(p =>
        p.price >= state.priceRange[0] && p.price <= state.priceRange[1]
      )

      // Brand filter
      if (state.selectedBrands.length > 0) {
        result = result.filter(p => state.selectedBrands.includes(p.brand))
      }

      // Sort
      switch (state.sortBy) {
        case 'price-asc':
          result.sort((a, b) => a.price - b.price)
          break
        case 'price-desc':
          result.sort((a, b) => b.price - a.price)
          break
        case 'rating-desc':
          result.sort((a, b) => b.rating - a.rating)
          break
        case 'reviews-desc':
          result.sort((a, b) => b.reviewCount - a.reviewCount)
          break
        default:
          // recommended: recommended first
          result.sort((a, b) => (b.recommended ? 1 : 0) - (a.recommended ? 1 : 0))
      }

      return result
    },

    allBrands: (state) => {
      const brands = [...new Set(state.products.map(p => p.brand))]
      return brands.sort()
    },

    compareProducts: (state) => {
      return state.products.filter(p => state.compareList.includes(p.id))
    },

    maxPrice: (state) => {
      return Math.max(...state.products.map(p => p.price))
    },
  },

  actions: {
    toggleCompare(productId) {
      const idx = this.compareList.indexOf(productId)
      if (idx > -1) {
        this.compareList.splice(idx, 1)
      } else {
        if (this.compareList.length >= 4) {
          alert('最多同时对比4款产品')
          return
        }
        this.compareList.push(productId)
      }
    },

    isInCompare(productId) {
      return this.compareList.includes(productId)
    },

    clearCompare() {
      this.compareList = []
    },

    setCategory(category) {
      this.selectedCategory = category
    },

    setSearch(query) {
      this.searchQuery = query
    },

    setPriceRange(range) {
      this.priceRange = range
    },

    setSort(sort) {
      this.sortBy = sort
    },

    toggleBrand(brand) {
      const idx = this.selectedBrands.indexOf(brand)
      if (idx > -1) {
        this.selectedBrands.splice(idx, 1)
      } else {
        this.selectedBrands.push(brand)
      }
    },

    resetFilters() {
      this.searchQuery = ''
      this.selectedCategory = 'all'
      this.priceRange = [0, 20000]
      this.sortBy = 'recommended'
      this.selectedBrands = []
    },
  },
})
