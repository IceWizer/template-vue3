<script setup lang="ts">
import { Footer, Header, Sidebar } from './componants/Layout';
import useLayout from './hooks/useLayout';
import { LayoutPartName } from './models/core/layout';

const layout = useLayout();
</script>

<template>
  <div class="--i-main-container">
    <Sidebar v-if="layout?.canDisplayPart(LayoutPartName.Sidebar)" />
    <div class="--i-main-content">
      <Header v-if="layout?.canDisplayPart(LayoutPartName.NavBar)" />
      <div class="--i-content">
        <router-view />
      </div>
      <Footer v-if="layout?.canDisplayPart(LayoutPartName.Footer)" />
    </div>
  </div>
</template>

<style lang="scss">
@use "./styles/styles.scss";
</style>

<style scoped lang="scss">
@use "./styles/app.scss";
</style>
