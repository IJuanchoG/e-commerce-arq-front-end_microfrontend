<template>
  <div class="cart-mfe">
    <div class="mfe-header">
      <h2>Shopping Cart</h2>
      <span class="mfe-badge">mfe-cart</span>
    </div>

    <div v-if="items.length === 0" class="empty-state">
      <span class="empty-icon">🛒</span>
      <p>Your cart is empty.</p>
      <router-link to="/">Browse Products →</router-link>
    </div>

    <div v-else class="cart-content">
      <div class="cart-list">
        <CartItem
          v-for="item in items"
          :key="item.id"
          :item="item"
          @remove="cartStore.removeItem($event)"
        />
      </div>
      <div class="cart-summary">
        <div class="summary-row">
          <span>Items</span>
          <span>{{ cartStore.totalItems }}</span>
        </div>
        <div class="summary-row total">
          <strong>Total</strong>
          <strong>${{ cartStore.totalPrice }}</strong>
        </div>
        <button class="btn-checkout">Proceed to Checkout</button>
        <button class="btn-clear" @click="cartStore.clear()">Clear Cart</button>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import CartItem from '../components/CartItem.vue'
import { useCartStore } from '../store/cartStore'

export default {
  name: 'CartView',
  components: { CartItem },
  setup() {
    const cartStore = useCartStore()
    const items = computed(() => cartStore.items)
    return { items, cartStore }
  }
}
</script>

<style scoped>
.mfe-header { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; }
h2 { color: #2c3e50; margin: 0; }
.mfe-badge {
  font-family: monospace;
  font-size: 0.7rem;
  background: #ebf5fb;
  color: #2980b9;
  border: 1px solid #2980b9;
  padding: 2px 8px;
  border-radius: 4px;
}
.empty-state { text-align: center; padding: 60px 0; color: #7f8c8d; }
.empty-icon { font-size: 4rem; display: block; margin-bottom: 16px; }
.empty-state a { color: #27ae60; text-decoration: none; display: block; margin-top: 12px; font-weight: 600; }

.cart-content { display: grid; grid-template-columns: 1fr 300px; gap: 32px; align-items: start; }
.cart-list { display: flex; flex-direction: column; gap: 12px; }
.cart-summary {
  background: white;
  border-radius: 10px;
  padding: 24px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.07);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.summary-row { display: flex; justify-content: space-between; font-size: 0.95rem; color: #555; }
.summary-row.total { padding-top: 12px; border-top: 1px solid #eee; font-size: 1.1rem; color: #2c3e50; }

.btn-checkout {
  background: #27ae60; color: white; border: none;
  padding: 12px; border-radius: 6px; cursor: pointer; font-size: 0.95rem;
}
.btn-checkout:hover { background: #219a52; }
.btn-clear {
  background: none; color: #e74c3c; border: 1px solid #e74c3c;
  padding: 8px; border-radius: 6px; cursor: pointer; font-size: 0.85rem;
}
.btn-clear:hover { background: #e74c3c; color: white; }

@media (max-width: 700px) {
  .cart-content { grid-template-columns: 1fr; }
}
</style>
