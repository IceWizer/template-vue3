<template>
  <div class="--i-login-container">
    <div class="--i-login-content">
      <h1>Logout</h1>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useConnectionStore } from '@/stores/connection.store';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router/auto';

const router = useRouter();

const logout = (): void => {
  const connectionStore = useConnectionStore();

  const handle = async () => {
    await connectionStore.logout();
    router.push({ name: 'login' });
  };

  handle();
};

onMounted(() => {
  logout();
});
</script>

<style scoped lang="scss">
@use "./login.scss";
</style>

<route lang="yaml">
name: logout
meta:
  requiresAuth: true
  redirectIfLoggedIn: false
  layout: "BODY_ONLY_LAYOUT"
</route>