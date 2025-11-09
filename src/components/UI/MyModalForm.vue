<template>
    <div class="modal" v-if="show" @click="showModal">
        <div @click.stop class="modal__content">
            <slot></slot>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        show: {
            type: Boolean,
            default: false,
        },
    },
    methods: {
        showModal() {
            this.$emit('update:show', false)
        },
    },
}
</script>

<style lang="less">
.modal {
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    background-color: rgba(0, 0, 0, 0.5);
    position: fixed;
    display: flex;

    &__content {
        margin: auto;
        background-color: white;
        border-radius: 12px;
        min-width: 500px;
        padding: 30px;
    }
}
</style>