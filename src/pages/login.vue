<template>
  <div class="--i-login-container">
    <div class="--i-login-content">
      <h1>Login</h1>
      <form class="--i-login-form" @submit="handleLogin">
        <input type="email" placeholder="Email" name="email" />
        <input type="password" placeholder="Password" name="password" />
        <p v-if="error !== null" class="--i-login-error">{{ error }}</p>
        <i-button variant="primary-green" type="submit" :disabled="isLoading">Login</i-button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import IButton from '@/componants/me/IButton/IButton.vue';
import { useConnectionStore } from '@/stores/connection.store';
import { ref } from 'vue';
import { useRouter } from 'vue-router/auto';

import type { Ref } from 'vue';

const router = useRouter();

const isLoading: Ref<boolean> = ref(false);
const error: Ref<string | null> = ref(null);

const handleLogin = async (e: SubmitEvent) => {
  e.preventDefault();

  const formData = new FormData(e.target as HTMLFormElement);
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (email === '' || password === '') {
    error.value = 'Please fill in all fields';
    return;
  }

  if (isLoading.value) return;

  isLoading.value = true;

  const connectionStore = useConnectionStore();

  await connectionStore.login(email, password)
    .then((success) => {
      console.log(success);
      if (success) {
        router.push({ name: 'dashboard' });
      } else {
        error.value = 'Invalid email or password';
      }
    })
    .catch((e) => {
      console.log("error");
      console.log(e);
      error.value = 'Invalid email or password';
    })
    .finally(() => {
      console.log("finally");
      isLoading.value = false;
    });
};
</script>

<style scoped lang="scss">
@use "./login.scss";
</style>

<route lang="yaml">
name: login
meta:
  requiresAuth: false
  redirectIfLoggedIn: true
  layout: "BODY_ONLY_LAYOUT"
</route>