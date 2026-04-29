<template>
  <div class="catalog-mfe">
    <div class="mfe-header">
      <h2>Product Catalog</h2>
      <span class="mfe-badge">mfe-catalog</span>
    </div>
    <p class="mfe-description">
      Browse our selection of products. Click "Add to Cart" to send an item to your cart
      via the shared event bus.
    </p>
    <div class="product-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { useCatalogStore } from '../store/catalogStore'

export default {
  name: 'CatalogView',
  components: { ProductCard },
  setup() {
    const catalogStore = useCatalogStore()
    const products = computed(() => catalogStore.allProducts)
    return { products }
  }
}
</script>

<style scoped>
.mfe-header { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
h2 { color: #2c3e50; margin: 0; }
.mfe-badge {
  font-family: monospace;
  font-size: 0.7rem;
  background: #eafaf1;
  color: #27ae60;
  border: 1px solid #27ae60;
  padding: 2px 8px;
  border-radius: 4px;
}
.mfe-description { color: #7f8c8d; font-size: 0.9rem; margin-bottom: 28px; }
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 20px;
}
</style>
