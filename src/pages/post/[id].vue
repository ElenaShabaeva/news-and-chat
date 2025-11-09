<template>
    <div class="post">
        <div class="post__container container">
            <p class="post__info"><span>Название:</span> {{ postData.title }}</p>
            <p class="post__info"><span>Описание:</span> {{ postData.description }}</p>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            postData: {},
        };
    },
    methods: {
        async getPost() {
            try {
                const url = `http://127.0.0.1:8080/news?news_id=${this.$route.params.id}`;
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Статус ответа: ", response.status);
                }
                const result = await response.json();
                this.postData = result;
            } catch (e) {
                console.log("Ошибка при получении информации о посте", e);
            }
        },
    },
    mounted() {
        this.getPost();
    },
};
</script>

<style lang="less">
.post {
    &__container {
        display: flex;
        flex-direction: column;
        align-items: center;
        row-gap: 30px;
    }

    &__info {
        width: 100%;
        text-align: left;
        font-size: 18px;

        span {
            font-size: 22px;
            font-weight: 500;
        }
    }
}
</style>
