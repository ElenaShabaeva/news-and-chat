<template>
    <TransitionGroup name="toaster">
        <div class="toaster">
            <div class="toaster__container container">
                {{ toasterText }}
            </div>
        </div>
    </TransitionGroup>
</template>

<script>
export default {
    props: {
        toasterText: {
            type: String,
            required: true,
        }
    },
    data() {
        return {
            // show: false
        };
    },
};
</script>

<style lang="less">
.toaster {
    // position: relative;
    width: 100%;

    &__container {
        position: absolute;
        top: 40px;
        right: 50%;
        z-index: 10;
        padding: 10px 20px;
        color: @white;
        background-color: @light_green;
    }
}

.toaster-move,
.toaster-enter-active,
.toaster-leave-active {
    transition: all 0.4s ease;
}
.toaster-enter-from,
.toaster-leave-to {
    opacity: 0;
    transform: translateY(-50px);
}
</style>
