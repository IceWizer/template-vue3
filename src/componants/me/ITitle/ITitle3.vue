<template>
    <i-title :level="3" :title="title">
        <slot></slot>
    </i-title>
</template>

<script lang="ts" setup>
import ITitle from './ITitle.vue';

defineProps<{
    title?: string;
}>();
</script>