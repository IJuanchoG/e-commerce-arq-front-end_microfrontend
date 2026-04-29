<template>
  <div class="product-card">
    <div class="product-image">{{ product.image }}</div>
    <span class="product-category">{{ product.category }}</span>
    <h3>{{ product.name }}</h3>
    <p class="price">${{ product.price }}</p>
    <button @click="addToCart">+ Add to Cart</button>
  </div>
</template>

<script>
import { eventBus } from '@/shared/eventBus'

export default {
  name: 'ProductCard',
  props: {
    product: { type: Object, required: true }
  },
  setup(props) {
    function addToCart() {
      // MFE communication: mfe-catalog → (eventBus) → mfe-cart
      eventBus.emit('cart:add', props.product)
    }
    return { addToCart }
  }
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 10px;
  padding: 24px 20px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.07);
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
}
.product-image { font-size: 3rem; }
.product-category {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #95a5a6;
}
h3 { font-size: 0.95rem; color: #2c3e50; margin: 0; }
.price { font-size: 1.15rem; font-weight: bold; color: #27ae60; }
button {
  margin-top: 8px;
  background: #2c3e50;
  color: white;
  border: none;
  padding: 9px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background 0.2s;
}
button:hover { background: #27ae60; }
</style>
