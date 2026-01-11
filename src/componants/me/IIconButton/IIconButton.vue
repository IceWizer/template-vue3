<template>
  <i-button :variant="variant" :color="color" @click="handleClick" :to="to"
    :additional-classes="[{ 'icon-button-rounded': rounded }]">
    <component :is="icon.endsWith('icon') ? icon : icon + '-icon'" />
  </i-button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router/auto';
import IButton from '../IButton/IButton.vue';

const router = useRouter();

interface Props {
  variant?: 'flat' | 'outlined' | 'filled' | string;
  color?: 'primary-green' | 'primary-blue' | string;
  icon?: string;
  to?: string | null;
  rounded?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary-green',
  icon: 'plus-icon',
  to: null,
  rounded: false,
});

const emit = defineEmits(['click']);

const handleClick = (event?: Event) => {
  if (props.to !== null) {
    router.push(props.to);
  } else {
    emit('click', event);
  }
};
</script>

<style scoped lang="scss">
@use "./IIconButton.scss";
</style>

<style lang="scss">
.button {
  &.icon-button-rounded {
    border-radius: 50%;
    padding: 10px;
    width: 50px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
