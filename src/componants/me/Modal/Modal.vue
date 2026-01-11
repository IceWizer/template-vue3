<template>
    <slot name="trigger" :open="handleOpen">
        <i-button variant="flat" color="primary-green" @click="handleOpen">
            Open Modal
        </i-button>
    </slot>
    <dialog ref="modal" class="modal-backdrop">
        <div :class="['modal', { 'modal-small': small }]">

            <header class="modal-header">
                <slot name="header">
                    <h2>{{ title }}</h2>
                    <i-icon-button icon="x" variant="flat" color="primary-green" @click="handleClose" />
                </slot>
            </header>

            <section class="modal-body">
                <slot name="body">
                    This is the default body!
                </slot>
            </section>

            <footer class="modal-footer">
                <slot name="footer" :close="handleClose">
                    This is the default footer!
                    <i-button variant="flat" color="primary-green" @click="handleClose">
                        Close Modal
                    </i-button>
                </slot>
            </footer>
        </div>
    </dialog>
</template>

<script lang="ts" setup>
import type { ModelRef, TemplateRef } from 'vue';
import { useTemplateRef, watch } from 'vue';
import IIconButton from '../IIconButton/IIconButton.vue';
import IButton from '../IButton/IButton.vue';

type Props = {
    title?: string;
    small?: boolean;
};

withDefaults(defineProps<Props>(), {
    title: 'Modal',
    small: false,
});

const emit = defineEmits(['close']);

const isOpen: ModelRef<boolean> = defineModel<boolean>('isOpen', { default: false });

const modal: TemplateRef<HTMLDialogElement> = useTemplateRef('modal');

const handleClose = (e?: Event) => {
    e?.preventDefault();
    e?.stopPropagation();
    emit('close');
    modal.value?.close();
    isOpen.value = false;
}

const handleOpen = () => {
    modal.value?.showModal();
    isOpen.value = true;
}

watch(isOpen, (newVal: boolean) => {
    if (newVal) {
        handleOpen();
    } else {
        handleClose();
    }
});
</script>

<style lang="scss" scoped>
@use "./Modal.scss"
</style>