<template>
    <div class="--i-input-date">
        <input :id="name" type="date" :name="name" v-model="modelValue" />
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

const modelValue = defineModel<string | undefined>({ required: true });

const currentPage = useRoute().name;
</script>

<style lang="scss" scoped>
@use "./IInputDate.scss";
</style>