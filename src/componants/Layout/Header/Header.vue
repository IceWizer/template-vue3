<template>
    <div class="--i-header">
        <div class="--i-header-content">
            <div class="--i-header-content-left">

            </div>
            <div class="--i-header-content-right">
                <IconButton v-if="isLoggedIn" variant="primary-green" icon="logout" to="/logout" rounded />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { isUserLoggedIn } from '@/auth/utils';
import IconButton from '@/componants/me/IconButton/IconButton.vue';
import { computed } from 'vue';

const isLoggedIn = computed(() => isUserLoggedIn());
</script>

<style scoped lang="scss">
@use "./Header.scss";
</style>