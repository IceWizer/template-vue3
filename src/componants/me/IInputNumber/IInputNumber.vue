<template>
    <div class="--i-input-number">
        <input :id="name" type="number" :name="name" v-model="modelValue"
            :placeholder="$t(`pages.${currentPage}.forms.${name}.placeholder`)" />
        <label :for="name">
            {{ $t(`pages.${currentPage}.forms.${name}.label`) }}
        </label>
    </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router/auto';

defineProps<{
    name: string;
}>();

const modelValue = defineModel<number | undefined>({ required: true });

const currentPage = useRoute().name;
</script>

<style lang="scss" scoped>
@use "./IInputNumber.scss";
</style>