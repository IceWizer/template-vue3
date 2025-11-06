<template>
  <div>
    <h1>Hello World Test</h1>
    <Button @click="handleClick" />
    <IconButton @click="handleClick" />
  </div>
</template>

<script setup lang="ts">
import Button from '@/componants/me/Button/Button.vue';
import IconButton from '@/componants/me/IconButton/IconButton.vue';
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