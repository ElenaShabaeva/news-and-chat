<template>
    <div class="chat">
        <div class="chat__container container">
            <div v-if="!joined">
                <h1 class="chat__title">Присоединиться к чату</h1>
                <div class="chat__join form">
                    <div class="form__item">
                        <label class="form__label">Имя</label>
                        <MyInput class="form__input" placeholder="Имя" v-model="userName" />
                        <span class="form__label form__label--error" v-if="error">{{ error }}</span>
                    </div>
                    <MyButton class="form__btn" type="button" @click="joinChat"
                        >Присоединиться</MyButton
                    >
                </div>
            </div>

            <div v-else>
                <div class="chat__top">
                    <p class="chat__username">
                        Username: <span>{{ userName }}</span>
                    </p>
                    <MyButton @click="leaveChat">Выйти</MyButton>
                </div>
                <div class="chat__messages">
                    <ul class="chat__messages-list" ref="messagesContainer">
                        <li
                            v-for="(msg, index) in messages"
                            :key="index"
                            class="chat__messages-item"
                        >
                            <div class="message">
                                <span class="message__user"
                                    >{{ msg.username }}:</span
                                >
                                <p
                                    class="message__text"
                                >
                                    {{ msg.text }}
                                </p>
                            </div>
                        </li>
                    </ul>
                    <div class="chat__join-item">
                        <div class="form__item">
                            <MyInput
                                class="form__input chat__input"
                                v-model="newMessage"
                                placeholder="Введите сообщение"
                                autocomplete="off"
                            />
                            <span class="form__label form__label--error" v-if="error">{{
                                error
                            }}</span>
                        </div>
                        <MyButton class="form__btn" type="button" @click="sendMessage"
                            >Отправить</MyButton
                        >
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import MyButton from "@/components/UI/MyButton.vue";
import MyInput from "@/components/UI/MyInput.vue";

export default {
    components: { MyInput, MyButton },
    data() {
        return {
            userName: "",
            showNameInput: false,
            joined: false,
            newMessage: "",
            messages: [],
            socket: null,
            joinMessage: "",
            error: "",
        };
    },
    methods: {
        scrollToBottom() {
            this.$nextTick(() => {
                const container = this.$refs.messagesContainer;
                if (container) {
                    container.scrollTop = container.scrollHeight;
                }
            });
        },
        joinChat() {
            if (!this.userName.trim()) {
                this.error = "Введите имя";
                return;
            }
            this.socket = new WebSocket(
                `ws://localhost:8080/ws/${encodeURIComponent(this.userName)}`
            );

            this.socket.onopen = () => {
                this.joined = true;
                this.showNameInput = false;
            };

            this.socket.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    this.messages.push(data);
                    console.log(data);
                    
                } catch {
                    // this.messages.push({ text: event.data });
                }
                this.scrollToBottom();
            };

             this.socket.onclose = (event) => {
                 this.joined = false;
                 this.socket = null;

                 if (event.code == 1006) {
                    this.error = "Имя уже занято"
                 }
             };
        },
        sendMessage() {
            if (this.newMessage.trim() === "" || !this.socket) {
                this.error = "Введите сообщение";
                return;
            }
            this.socket.send(this.newMessage);
            this.newMessage = "";
            this.error = "";
        },
        leaveChat() {
            this.error = "";
            if (this.socket) {
                this.socket.close();
                this.socket = null;
            }
            this.joined = false;
            this.userName = "";
            this.messages = [];
            this.showNameInput = false;
        },
    },
};
</script>

<style lang="less">
.chat {
    &__container {
        max-width: 50%;
        display: flex;
        flex-direction: column;
        row-gap: 60px;
    }

    &__title {
        text-align: center;
    }

    &__join {
        display: flex;
        flex-direction: column;
        row-gap: 30px;
    }

    &__top {
        display: flex;
        justify-content: space-between;
        column-gap: 20px;
        align-items: center;
        margin-bottom: 30px;
    }

    &__username {
        font-size: 22px;

        span {
            font-size: 18px;
            color: @light_orange;
        }
    }

    &__messages {
        height: calc(100vh - 300px);
        background-color: white;
        display: grid;
        grid-template-rows: calc(100vh - 300px) auto;
        row-gap: 10px;
    }

    &__messages-list {
        overflow-y: auto;
        padding: 20px;
        display: flex;
        flex-direction: column;
        row-gap: 10px;
    }

    &__join-item {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr auto;
        column-gap: 10px;

        button,
        .form__btn {
            align-self: start;
        }
    }
}
</style>
