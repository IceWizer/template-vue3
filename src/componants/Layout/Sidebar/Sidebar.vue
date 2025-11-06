<template>
    <div class="--i-sidebar">
        <div class="--i-sidebar-content">
            <div class="--i-sidebar-content-header">
            </div>
            <div class="--i-sidebar-content-body">
                <RouterLink v-for="item in menu" :key="item.routeName" :to="item.routeName">
                    <div :class="[
                        '--i-sidebar-content-body-item',
                        { '--i-sidebar-content-body-item-active': $route.name === item.routeName }
                    ]">
                        <component :is="item.icon" :size="20" class="--i-sidebar-content-body-item-icon" />
                        <span class="--i-sidebar-content-body-item-text">{{ ucfirst(item.name) }}</span>
                    </div>
                </RouterLink>
            </div>
            <div class="--i-sidebar-content-footer">
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { menu } from '@/utils/menu';
import { ucfirst } from '@/utils/string.util';
</script>

<style scoped lang="scss">
@use "./Sidebar.scss";
</style>