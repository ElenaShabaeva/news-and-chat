<template>
    <form @submit.prevent class="form">
        <div class="form__top">
            <h4 class="form__title">Изменение поста</h4>
            <button class="form__btn" @click="closeModal">Закрыть</button>
        </div>
        <span class="form__error">{{ errorText }}</span>
        <div class="form__fields">
            <ul class="form__list">
                <li class="form__item">
                    <label class="form__label">Название</label>
                    <MyInput
                        v-focus
                        class="form__input"
                        placeholder="Название"
                        v-model="post.title"
                    />
                    <span class="form__label form__label--error" v-if="errorTitle">{{ errorTitle }}</span>
                </li>
                <li class="form__item">
                    <label class="form__label">Описание</label>
                    <div>
                        <textarea v-model="post.description" class="form__textarea" :maxlength="maxLength" minlength="10"></textarea>
                        <span class="form__label form__label--count">{{ post.description.length }} / {{ maxLength }}</span>
                    </div>
                    <span class="form__label form__label--error" v-if="errorDescription">{{ errorDescription }}</span>
                </li>
            </ul>
        </div>
        <MyButton class="form__btn" type="button" @click="updatePost">Обновить</MyButton>
    </form>
</template>

<script>
import MyButton from "./UI/MyButton.vue";
import MyInput from "./UI/MyInput.vue";

export default {
    components: { MyInput, MyButton },
    props: {
        oldPost: {
            type: Object,
            required: true,
        },
        errorText: {
            type: String,
            default: "",
        },
        errorTitle: {
            type: String,
            default: "",
        },
        errorDescription: {
            type: String,
            default: "",
        },
    },
    data() {
        return {
            post: {
                title: "",
                description: "",
            },
            show: false,
            maxLength: 100,
        };
    },
    methods: {
        updatePost() {
            this.post.id = this.oldPost.id;
            this.$emit("update", this.post);
        },
        closeModal() {
            this.$emit("closeModal", this.show);
        },
    },
    watch: {
        oldPost: {
            immediate: true,
            handler(newVal) {
                this.post = { ...newVal, id: newVal.id };
            },
        },
    },
};
</script>

