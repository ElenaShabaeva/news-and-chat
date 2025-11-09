<template>
    <article class="card">
        <div class="card__info">
            <RouterLink class="card__link" :to="{ name: 'post', params: { id: post.id } }">{{ post.title }}</RouterLink>
            <p class="card__description">{{ post.description }}</p>
        </div>
        <div class="card__buttons">
            <MyButton class="card__button" @click="$emit('update', post)">Изменить</MyButton>
            <MyButton class="card__button" @click="$emit('remove', post.id)">Удалить</MyButton>
        </div>
    </article>
</template>

<script>
import MyButton from "./UI/MyButton.vue";

export default {
    components: { MyButton },
    props: {
        post: {
            type: Object,
            required: true,
        },
    },
    methods: {
        goToPost(post) {
            this.$router.push({
                name: "post",
                params: { id: post.id },
                state: { post },
            });
        },
    },
};
</script>

<style lang="less">
.card {
    display: flex;
    justify-content: space-between;
    padding: 20px 30px 20px 20px;
    background-color: @white;
    border: 1px solid @white;
    transition: all 0.2s;

    &:hover {
        border-color: fade(@brown, 50%);
        .post-card__title {
            color: @dark_orange;
        }
    }

    &__info {
        flex-grow: 1;
        margin-right: 40px;
        min-width: 0;
    }

    &__link {
        margin-bottom: 8px;
        font-size: 20px;
        color: @light_orange;
        transition: color 0.2s;
        cursor: pointer;

        &:active,
        &:hover,
        &--active,
        &.router-link-exact-active {
            color: @dark_orange;
        }
    }

    &__description {
        max-width: 100%;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
    }

    &__buttons {
        display: flex;
        column-gap: 20px;
        flex-shrink: 0;
    }

    &__button {
        padding: 6px 12px;
    }
}
</style>
