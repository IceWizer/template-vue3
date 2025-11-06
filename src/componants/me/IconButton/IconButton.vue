<template>
  <Button :variant="variant" @click="handleClick" :to="to" :additional-classes="[{ 'icon-button-rounded': rounded }]">
    <component :is="icon.endsWith('icon') ? icon : icon + '-icon'" />
  </Button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router/auto';
import Button from '../Button/Button.vue';

const router = useRouter();

interface Props {
  variant?: 'primary-green' | 'primary-blue' | string;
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

const handleClick = () => {
  if (props.to !== null) {
    router.push(props.to);
  } else {
    emit('click');
  }
};
</script>

<style scoped lang="scss">
@use "./IconButton.scss";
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