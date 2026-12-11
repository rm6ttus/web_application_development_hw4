<template>
  <div class="form-page">
    <form class="form-box" @submit.prevent="logIn">
      <h3>Log in</h3>
      <label for="email">Email</label>
      <input id="email" type="email" v-model="email" placeholder="Email" required />
      <label for="password">Password</label>
      <input id="password" type="password" v-model="password" placeholder="Password" required />
      <p v-if="error" class="error">{{ error }}</p>
      <div class="buttons">
        <button type="submit">Login</button>
        <span>or</span>
        <button type="button" @click="$router.push('/signup')">Signup</button>
      </div>
    </form>
  </div>
</template>

<script>
import { API } from '../auth'

export default {
  name: 'LogInView',
  data: () => ({ email: '', password: '', error: '' }),
  methods: {
    async logIn() {
      this.error = ''
      try {
        const res = await fetch(`${API}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email: this.email, password: this.password }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)
        this.$router.push('/')
      } catch (e) {
        this.error = e.message
      }
    },
  },
}
</script>