<template>
  <button :class="['button', `button-${variant}`, `button-${color}`, ...additionalClasses]" @click="handleClick"
    :to="to">
    <slot>Button</slot>
  </button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router/auto';

const router = useRouter();

interface Props {
  variant?: 'flat' | 'outlined' | 'filled' | string;
  color?: 'primary-green' | 'primary-blue' | string;
  to?: string | null;
  additionalClasses?: (string | Record<string, boolean>)[];
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'filled',
  color: 'primary-green',
  to: null,
  additionalClasses: () => [] as (string | Record<string, boolean>)[],
});

const emit = defineEmits(['click']);

const handleClick = () => {
  if (props.to !== null) {
    router.push(props.to);
  } else {
    emit('click');
  }
};
</script>

<style scoped lang="scss">
@use "./IButton.scss";
</style>