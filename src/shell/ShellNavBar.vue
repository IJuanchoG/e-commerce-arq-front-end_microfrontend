<template>
  <nav class="shell-nav">
    <router-link to="/" class="brand">🛒 ShopMFE</router-link>
    <div class="nav-links">
      <router-link to="/">Catalog</router-link>
      <router-link to="/cart" class="nav-cart">
        Cart
        <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
      </router-link>
      <router-link to="/account">
        <span v-if="isLoggedIn" class="user-dot">●</span>
        Account
      </router-link>
    </div>
  </nav>
</template>

<script>
import { computed } from 'vue'
import { useCartStore } from '@/mfe-cart/store/cartStore'
import { useAccountStore } from '@/mfe-account/store/accountStore'

export default {
  name: 'ShellNavBar',
  setup() {
    const cartStore = useCartStore()
    const accountStore = useAccountStore()
    const cartCount = computed(() => cartStore.totalItems)
    const isLoggedIn = computed(() => accountStore.isLoggedIn)
    return { cartCount, isLoggedIn }
  }
}
</script>

<style scoped>
.shell-nav {
  display: flex;
  align-items: center;
  padding: 0 32px;
  height: 58px;
  background: #2c3e50;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
.brand {
  font-size: 1.15rem;
  font-weight: 700;
  color: white;
  text-decoration: none;
  margin-right: auto;
  letter-spacing: 0.5px;
}
.nav-links { display: flex; gap: 28px; align-items: center; }
.nav-links a {
  color: #bdc3c7;
  text-decoration: none;
  font-size: 0.9rem;
  position: relative;
  padding: 4px 0;
  transition: color 0.2s;
}
.nav-links a:hover { color: white; }
.nav-links a.router-link-active { color: #2ecc71; font-weight: 600; }
.cart-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #e74c3c;
  color: white;
  border-radius: 10px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  font-size: 0.7rem;
  margin-left: 5px;
  font-weight: bold;
}
.user-dot { color: #2ecc71; font-size: 0.6rem; margin-right: 4px; }
</style>
