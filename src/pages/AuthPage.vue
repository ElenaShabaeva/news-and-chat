<template>
    <!-- <div class="auth">
        <div class="auth__wrapper">
            <h3 class="auth__title h3">С возвращением</h3>
            <form @submit.prevent class="auth__form">
                <div class="auth__form-list">
                    <label class="form__field">
                        <span class="paragraph-14-regular">Email</span>
                        <MyInput
                            type="email"
                            required="true"
                            placeholder="Email"
                            v-model="authForm.email"
                            @blur="validateEmail"
                        ></MyInput>
                        <span v-if="errorEmail" class="error">{{ errorEmail }}</span>
                    </label>
                    <label class="form__field">
                        <span class="paragraph-14-regular">Пароль</span>
                        <MyInput
                            type="password"
                            required="true"
                            placeholder="Пароль"
                            v-model="authForm.password"
                        ></MyInput>
                    </label>
                </div>
                <MyButton :buttonColor="true" @click="login">Войти</MyButton>
            </form>
            <router-link to="/register" class="auth__link">Ещё нет аккаунта?</router-link>
        </div>
    </div> -->

    <div class="modal">
        <div @click.stop class="modal__content">
            <form @submit.prevent class="form">
                <div class="form__top">
                    <h4 class="form__title">Авторизация</h4>
                </div>
                <span class="form__error" v-if="error">{{ error }}</span>
                <div class="form__fields">
                    <ul class="form__list">
                        <li class="form__item">
                            <label class="form__label"><span>*</span>Email</label>
                            <MyInput
                                class="form__input"
                                placeholder="email@gmail.com"
                                v-model="authForm.email"
                                @blur="validateEmail"
                            />
                            <span class="form__label form__label--error" v-if="errorEmail">{{
                                errorEmail
                            }}</span>
                        </li>
                        <li class="form__item">
                            <label class="form__label"><span>*</span>Пароль</label>
                            <MyInput
                                class="form__input"
                                placeholder="12345678"
                                type="password"
                                v-model="authForm.password"
                                @blur="validatePassword"
                            />
                            <span class="form__label form__label--error" v-if="errorPassword">{{
                                errorPassword
                            }}</span>
                        </li>
                    </ul>
                </div>
                <div class="form__actions">
                    <router-link to="/registration" class="auth__link"
                        >Ещё нет аккаунта?</router-link
                    >
                    <MyButton class="form__btn" type="button" @click="login">Войти</MyButton>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import { API_URL } from "../../api.config";
import AuthForm from "@/components/AuthForm.vue";
import MyButton from "@/components/UI/MyButton.vue";
import MyInput from "@/components/UI/MyInput.vue";

export default {
    components: { MyInput, MyButton, AuthForm },
    data() {
        return {
            authForm: {
                email: "",
                password: "",
            },
            errorEmail: "",
            errorPassword: "",
            error: "",
        };
    },
    methods: {
        async login() {
            this.validateEmail();
            this.validatePassword();

            if (this.errorEmail || this.errorPassword || this.errorRepeatPassword) {
                return;
            }

            try {
                const response = await fetch(`${API_URL}/user/login`, {
                    method: "POST",
                    body: JSON.stringify(this.authForm),
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    if (response.status === 400) {
                        this.error = "Неправильно введен Email или Пароль";
                        return;
                    }
                    throw new Error("Статус ответа: ", response.status);
                }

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
        validatePassword() {
            const password = this.authForm.password;
            if (!password) {
                this.errorPassword = "Пароль обязателен";
            } else if (password.length !== 8) {
                this.errorPassword = "Пароль должен быть длиной ровно 8 символов";
            } else if (/\s/.test(password)) {
                this.errorPassword = "Пароль не должен содержать пробелов";
            } else {
                this.errorPassword = "";
            }
        },
    },
};
</script>

<style lang="less">
.auth {
    display: flex;
    flex-direction: column;
    gap: 40px;
    box-sizing: border-box;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    // padding: 90px 100px 50px;
    background-color: fade(@brown, 30%);
    overflow-y: auto;
    z-index: 110;

    &__wrapper {
        box-sizing: border-box;
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 40px;
        width: 100%;
        max-width: 544px;
        margin: auto;
        background-color: @light_gray;
        padding: 20px 72px 40px;
        border-radius: 24px;
    }

    &__title {
        position: relative;
        padding-top: 84px;

        &::after {
            content: "";
            position: absolute;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: linear-gradient(#ade3fa, #4886e8);
            top: 0;
            left: calc(50% - 28px);
        }
    }

    &__form {
        display: flex;
        flex-direction: column;
        padding-inline: 36px;
        gap: 32px;
        width: 100%;
    }

    &__form-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    &__link {
        color: @light_orange;
        transition: all 0.3s;

        &:hover {
            @media (hover: hover) {
                color: @dark_orange;
            }
        }
    }
}
</style>
