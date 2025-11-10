<template>
    <form @submit.prevent class="form">
        <div class="form__top">
            <h4 class="form__title">Авторизация</h4>
        </div>
        <!-- <span class="form__error">{{ errorText }}</span> -->
        <div class="form__fields">
            <ul class="form__list">
                <li class="form__item">
                    <label class="form__label"><span>*</span>Email</label>
                    <MyInput
                        v-focus
                        class="form__input"
                        placeholder="Название"
                        v-model="authForm.email"
                    />
                    <span class="form__label form__label--error" v-if="errorTitle">{{ errorEmail }}</span>
                </li>
                <li class="form__item">
                    <label class="form__label"><span>*</span>Пароль</label>
                    <MyInput
                        v-focus
                        class="form__input"
                        placeholder="Название"
                        v-model="authForm.password"
                    />
                    <span class="form__label form__label--error" v-if="errorTitle">{{ errorPassword }}</span>
                </li>
            </ul>
        </div>
        <MyButton class="form__btn" type="button" @click="login">Войти</MyButton>
    </form>
</template>

<script>
import { API_URL } from "../../api.config";
import MyButton from "@/components/UI/MyButton.vue";
import MyInput from "@/components/UI/MyInput.vue";

export default {
    components: { MyInput, MyButton },
    data() {
        return {
            authForm: {
                email: "",
                password: "",
            },
            errorEmail: '',
        };
    },
    methods: {
        async login() {
            try {
                const response = await fetch(`${API_URL}/user/login`, {
                    method: "POST",
                    body: JSON.stringify(this.authForm),
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                const result = await response.json();
                localStorage.setItem("token", result.token);
                this.$router.push("/");
            } catch (e) {
                console.log("Ошибка авторизации", e);
            }
        },
        validateEmail() {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!this.authForm.email) {
                this.errorEmail = "Email обязателен";
            } else if (!emailPattern.test(this.authForm.email)) {
                this.errorEmail = "Введите корректный Email";
            } else {
                this.errorEmail = "";
            }
        },
    },
};
</script>