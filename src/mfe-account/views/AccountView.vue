<template>
  <div class="account-mfe">
    <div class="mfe-header">
      <h2>My Account</h2>
      <span class="mfe-badge">mfe-account</span>
    </div>
    <AccountProfile />
  </div>
</template>

<script>
import AccountProfile from '../components/AccountProfile.vue'

export default {
  name: 'AccountView',
  components: { AccountProfile }
}
</script>

<style scoped>
.mfe-header { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; }
h2 { color: #2c3e50; margin: 0; }
.mfe-badge {
  font-family: monospace;
  font-size: 0.7rem;
  background: #fef9e7;
  color: #d4ac0d;
  border: 1px solid #d4ac0d;
  padding: 2px 8px;
  border-radius: 4px;
}
</style>
