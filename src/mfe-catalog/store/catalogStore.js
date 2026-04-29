import { defineStore } from 'pinia'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: [
      { id: 1, name: 'Laptop Pro 15"', price: 1299, image: '💻', category: 'Electronics' },
      { id: 2, name: 'Wireless Headphones', price: 199, image: '🎧', category: 'Electronics' },
      { id: 3, name: 'Mechanical Keyboard', price: 89, image: '⌨️', category: 'Peripherals' },
      { id: 4, name: 'USB-C Hub 7-in-1', price: 49, image: '🔌', category: 'Peripherals' },
      { id: 5, name: 'Webcam HD 1080p', price: 79, image: '📷', category: 'Peripherals' },
      { id: 6, name: 'Smart Watch', price: 249, image: '⌚', category: 'Wearables' },
    ]
  }),
  getters: {
    allProducts: (state) => state.products
  }
})
