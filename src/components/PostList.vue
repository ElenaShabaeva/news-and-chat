<template>
    <div class="listing">
        <div class="listing__container">
            <PostCard v-for="post in postList" :key="post.id" :post="post" @remove="$emit('remove', post.id)"  @update="$emit('update', post)"/>
        </div>
    </div>
</template>

<script>
import PostCard from "./PostCard.vue";

export default {
    components: { PostCard },
    props: {
        postList: {
            type: Object,
            required: true,
        },
    },
    methods: {
        
    },
};
</script>

<style lang="less">
.listing {
    margin-bottom: 100px;

    &__container {
        display: flex;
        flex-direction: column;
        row-gap: 20px;
    }
}
</style>
