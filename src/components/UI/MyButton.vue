<template>
    <button class="btn">
        <slot></slot>
    </button>
</template>

<style lang="less">
.btn {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    padding: 10px 15px;
    background: none;
    color: @brown;
    border: 1px solid @brown;
    outline: none;
    cursor: pointer;
    line-height: 20px;
    transition: all 0.3s;

    &:hover{
        background-color: @light_green;
    }
}
</style>