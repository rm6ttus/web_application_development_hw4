<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/contacts">Contacts</router-link> |
    <router-link to="/login">Login</router-link> |
    <router-link to="/signup">Signup</router-link> |
    <a href="#" @click.prevent="logout">Logout</a>
  </nav>
  <router-view />
</template>

<script>
import { API } from './auth'
export default {
  methods: {
    async logout() {
      await fetch(`${API}/auth/logout`, { credentials: 'include' })
      this.$router.push('/login')
    },
  },
}
</script>

<style>
.form-page { display: flex; justify-content: center; margin-top: 40px; }
.form-box {
  display: flex; flex-direction: column; gap: 8px;
  width: 320px; padding: 24px; border-radius: 10px;
  background: #e8eef3; box-shadow: 0 2px 8px rgba(0,0,0,.15); text-align: left;
}
.form-box input { padding: 8px; border: 1px solid #ccc; border-radius: 5px; }
.form-box button {
  padding: 8px 16px; border: none; border-radius: 5px;
  background: #42b983; color: white; cursor: pointer;
}
.buttons { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 8px; }
.error { color: #c0392b; font-size: 14px; }
</style>