<template>
  <div class="account-profile">
    <div v-if="isLoggedIn" class="profile-info">
      <div class="avatar">{{ user.name.charAt(0).toUpperCase() }}</div>
      <h3>{{ user.name }}</h3>
      <p class="user-email">{{ user.email }}</p>
      <div class="profile-actions">
        <router-link to="/cart" class="btn-secondary">View Cart</router-link>
        <button class="btn-danger" @click="accountStore.logout()">Logout</button>
      </div>
    </div>

    <form v-else class="login-form" @submit.prevent="handleLogin">
      <h3>Sign In to Your Account</h3>
      <p class="form-hint">Enter any name and email to simulate login.</p>
      <label>Full Name</label>
      <input v-model="form.name" placeholder="e.g. Ana García" required />
      <label>Email</label>
      <input v-model="form.email" type="email" placeholder="e.g. ana@example.com" required />
      <button type="submit">Login</button>
    </form>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useAccountStore } from '../store/accountStore'

export default {
  name: 'AccountProfile',
  setup() {
    const accountStore = useAccountStore()
    const isLoggedIn = computed(() => accountStore.isLoggedIn)
    const user = computed(() => accountStore.user)
    const form = ref({ name: '', email: '' })

    function handleLogin() {
      accountStore.login({ name: form.value.name, email: form.value.email })
    }

    return { isLoggedIn, user, form, accountStore, handleLogin }
  }
}
</script>

<style scoped>
.account-profile { max-width: 420px; margin: 0 auto; }

.profile-info { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; }
.avatar {
  width: 80px; height: 80px; border-radius: 50%;
  background: #2c3e50; color: white;
  font-size: 2.2rem; display: flex; align-items: center; justify-content: center;
}
.profile-info h3 { font-size: 1.3rem; color: #2c3e50; margin: 0; }
.user-email { color: #7f8c8d; font-size: 0.9rem; }
.profile-actions { display: flex; gap: 12px; margin-top: 8px; }

.login-form { display: flex; flex-direction: column; gap: 10px; background: white; padding: 28px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.07); }
.login-form h3 { color: #2c3e50; margin-bottom: 4px; }
.form-hint { font-size: 0.8rem; color: #95a5a6; margin-bottom: 6px; }
label { font-size: 0.85rem; font-weight: 600; color: #555; }
input { padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 0.95rem; }
input:focus { outline: none; border-color: #27ae60; }

button, .btn-secondary, .btn-danger {
  padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; font-size: 0.9rem; text-decoration: none; text-align: center;
}
button[type="submit"] { background: #2c3e50; color: white; margin-top: 6px; }
button[type="submit"]:hover { background: #27ae60; }
.btn-secondary { background: #ecf0f1; color: #2c3e50; }
.btn-danger { background: #e74c3c; color: white; }
.btn-danger:hover { background: #c0392b; }
</style>
