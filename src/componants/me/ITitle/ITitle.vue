<template>
    <component :is="`h${level}`" class="--i-title">
        {{ title }}
        <slot></slot>
    </component>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
    title?: string;
    level: 1 | 2 | 3 | 4 | 5 | 6;
}>(), {
    level: 1,
});
</script>