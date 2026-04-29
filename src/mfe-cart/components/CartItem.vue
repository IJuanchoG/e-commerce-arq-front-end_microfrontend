<template>
  <div class="cart-item">
    <span class="item-image">{{ item.image }}</span>
    <div class="item-details">
      <span class="item-name">{{ item.name }}</span>
      <span class="item-qty">Qty: {{ item.qty }}</span>
    </div>
    <span class="item-price">${{ item.price * item.qty }}</span>
    <button class="remove-btn" @click="$emit('remove', item.id)" title="Remove">✕</button>
  </div>
</template>

<script>
export default {
  name: 'CartItem',
  props: {
    item: { type: Object, required: true }
  },
  emits: ['remove']
}
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  padding: 16px 20px;
  border-radius: 8px;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.06);
}
.item-image { font-size: 2rem; min-width: 40px; text-align: center; }
.item-details { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.item-name { font-weight: 600; color: #2c3e50; font-size: 0.95rem; }
.item-qty { font-size: 0.8rem; color: #7f8c8d; }
.item-price { font-weight: bold; color: #27ae60; min-width: 64px; text-align: right; font-size: 1rem; }
.remove-btn {
  background: none;
  border: 1px solid #e74c3c;
  color: #e74c3c;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  cursor: pointer;
  font-size: 0.75rem;
  line-height: 1;
  transition: background 0.2s, color 0.2s;
}
.remove-btn:hover { background: #e74c3c; color: white; }
</style>
