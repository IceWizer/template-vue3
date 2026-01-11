<template>
  <div>
    <h1>Hello World Test</h1>
    <i-button @click="handleClick" />
    <i-icon-button @click="handleClick" />
  </div>
</template>

<script setup lang="ts">
import IButton from '@/componants/me/IButton/IButton.vue';
import IIconButton from '@/componants/me/IIconButton/IIconButton.vue';
import router from '@/router';

const handleClick = () => {
  console.log('Button clicked');
  router.push({ name: "dashboard" })
};
</script>

<route lang="yaml">
name: any
meta:
    requiresAuth: true
    redirectIfLoggedIn: false
    layout: "FULL_LAYOUT"
</route>