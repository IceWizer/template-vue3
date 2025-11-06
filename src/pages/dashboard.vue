<template>
  <div>
    <h1>Hello World dashboard</h1>
  </div>
</template>

<script setup lang="ts">
</script>

<route lang="yaml">
name: dashboard
meta:
    requiresAuth: true
    redirectIfLoggedIn: false
    layout: DEFAULT_LAYOUT
</route>