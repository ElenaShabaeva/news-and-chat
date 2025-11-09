<template>
    <div class="page-header">
        <div class="page-header__container container">
            <nav class="page-header__nav">
                <ul class="page-header__list">
                    <li class="page-header__item">
                        <RouterLink class="page-header__link" to="/"
                            >Лабораторная работа №2</RouterLink
                        >
                    </li>
                    <li class="page-header__item">
                        <RouterLink class="page-header__link" to="/chat"
                            >Лабораторная работа №6</RouterLink
                        >
                    </li>
                </ul>
                <MyButton @click="logout" class="page-header__btn">Выйти</MyButton>
            </nav>
        </div>
    </div>
</template>

<script>
import MyButton from './UI/MyButton.vue';

export default{
    components: {MyButton},
    methods: {
        logout() {
            localStorage.removeItem('token')
            this.$router.push('/login')
        }
    }
}
</script>

<style lang="less">
.page-header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background-color: @brown;
    z-index: 100;

    &__container {
        display: flex;
        justify-content: center;
        padding-block: 20px;
        color: @white;
    }

    &__nav{
        display: flex;
        width: 100%;
        column-gap: 80px;
        justify-content: space-between;
        align-items: center;
    }

    &__list {
        display: flex;
        gap: 30px;
    }

    &__link {
        transition: all 0.3s;
        position: relative;

        &::before {
            content: "";
            display: block;
            position: absolute;
            width: 0;
            height: 1px;
            bottom: -2px;
            left: 0;
            transform: translateX(100%);
            transition: all 0.3s;
        }

        &:hover {
            &::before{
                width: 100%;
                transform: translateX(0);
                background-color: @light_orange;
            }
        }

        &:active,
        &:hover,
        &--active,
        &.router-link-exact-active {
            color: @light_orange;
        }
    }

    &__btn{
        color: @brown;
        background-color: @white;
    }
}
</style>
