<template>
    <input class="input" type="text" :value="modelValue" @input="updateInput" />
</template>

<script>
export default {
    props: {
        modelValue: [String, Number],
    },
    methods: {
        updateInput(event) {
            this.$emit('update:modelValue', event.target.value)
        },
    },
}
</script>

<style lang="less">
.input {
    width: 100%;
    border: 1px solid @light_green;
    padding: 10px 15px;
}
</style>