export const API = 'http://localhost:3000';

export default {
  async authenticated() {
    try {
      const res = await fetch(`${API}/auth/authenticate`, { credentials: 'include' });
      const data = await res.json();
      return data.authenticated;
    } catch {
      return false;
    }
  },
};