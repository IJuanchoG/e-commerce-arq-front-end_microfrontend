<template>
  <div id="app-shell">
    <ShellNavBar />
    <main class="shell-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue'
import ShellNavBar from '@/shell/ShellNavBar.vue'
import { eventBus } from '@/shared/eventBus'
import { useCartStore } from '@/mfe-cart/store/cartStore'

export default {
  name: 'AppShell',
  components: { ShellNavBar },

  /**
   * Shell wires cross-MFE events. mfe-catalog emits 'cart:add' → shell routes
   * it to the cart domain store. Neither MFE references the other directly.
   */
  setup() {
    const cartStore = useCartStore()

    function onCartAdd(product) {
      cartStore.addItem(product)
    }

    onMounted(() => {
      eventBus.on('cart:add', onCartAdd)
    })

    onUnmounted(() => {
      eventBus.off('cart:add', onCartAdd)
    })
  }
}
</script>

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  background: #f0f2f5;
  color: #2c3e50;
}
#app-shell { min-height: 100vh; display: flex; flex-direction: column; }
.shell-content {
  flex: 1;
  padding: 36px 32px;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
}
</style>
