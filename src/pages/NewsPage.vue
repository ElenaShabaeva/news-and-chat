<template>
    <div class="news">
        <div class="news__container container">
            <MyButton class="news__button" @click="showCreateModal">Создать пост</MyButton>
            <h3 v-if="!posts.length">Упс, постов нет :(</h3>
            <PostList :postList="posts" @remove="removePost" @update="showUpdateModal" />
        </div>
        <TransitionGroup name="modal">
            <div class="toaster" v-if="showToaster">
                <span>{{ toasterText }}</span>
            </div>
        </TransitionGroup>
    </div>
    <MyModalForm v-model:show="createModalVisible">
        <CreatePostForm
            @create="createPost"
            @closeModal="closeCreateModal"
            :errorText="errorText"
            :errorTitle="errorTitle"
            :errorDescription="errorDescription"
        />
    </MyModalForm>
    <MyModalForm v-model:show="updateModalVisible">
        <UpdatePostForm
            @update="updatePost"
            @closeModal="closeUpdateModal"
            :oldPost="currentPost"
            :errorText="errorText"
            :errorTitle="errorTitle"
            :errorDescription="errorDescription"
        />
    </MyModalForm>
</template>

<script>
import PostList from "@/components/PostList.vue";
import MyButton from "@/components/UI/MyButton.vue";
import MyModalForm from "@/components/UI/MyModalForm.vue";
import CreatePostForm from "@/components/CreatePostForm.vue";
import UpdatePostForm from "@/components/UpdatePostForm.vue";
import MyToaster from "@/components/UI/MyToaster.vue";
import { API_URL } from "../../api.config";

export default {
    components: { PostList, MyButton, MyModalForm, CreatePostForm, UpdatePostForm, MyToaster },
    data() {
        return {
            posts: [],
            currentPost: null,
            createModalVisible: false,
            updateModalVisible: false,
            errorText: null,
            errorTitle: null,
            errorDescription: null,
            toasterText: null,
            showToaster: false,
            toasters: [],
        };
    },
    methods: {
        async getPostList() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`${API_URL}/news/all-news`, {
                    headers: {
                        Authorization: "Bearer " + token,
                    },
                });

                if (!response.ok) {
                    if (response.status === 401) {
                        localStorage.removeItem("token");
                        this.$router.push("/login");
                        return;
                    }
                    throw new Error("Статус ответа: ", response.status);
                }

                const result = await response.json();
                this.posts = result;
            } catch (e) {
                console.log("Ошибка получение списка постов", e);
            }
        },
        async createPost(post) {
            try {
                const token = localStorage.getItem("token");
                const title = post.title.trim();
                const description = post.description.trim();

                if (title.length < 10) {
                    this.errorTitle = "Значение должно содержать минимум 10 символов";
                    return;
                }

                if (title.length > 50) {
                    this.errorTitle = "Значение должно быть не более 50 символов";
                    return;
                }

                if (description.length < 10) {
                    this.errorDescription = "Значение должно содержать минимум 10 символов";
                    return;
                }

                const formData = new FormData();
                formData.append("title", title);
                formData.append("description", description);

                const response = await fetch(`${API_URL}/news/create`, {
                    method: "POST",
                    body: formData,
                    headers: {
                        Authorization: "Bearer " + token,
                    },
                });

                if (!response.ok) {
                    if (response.status === 400) {
                        this.errorText = "Пост с таким названием уже существует";
                        return;
                    }
                    if (response.status === 401) {
                        localStorage.removeItem("token");
                        this.$router.push("/login");
                        return;
                    }
                }

                this.errorText = "";
                this.errorTitle = "";
                this.errorDescription = "";
                this.showToaster = true;
                this.toasterText = "Пост успешно добавлен";
                this.getPostList();

                setTimeout(() => {
                    this.showToaster = false;
                    this.toasterText = null;
                }, 2000);
            } catch (e) {
                console.log("Ошибка при создании поста", e);
            }
            this.createModalVisible = false;
        },
        async removePost(postId) {
            try {
                const token = localStorage.getItem("token");
                const url = `${API_URL}/news/delete?news_id=${postId}`;
                const response = await fetch(url, {
                    method: "DELETE",
                    headers: {
                        Authorization: "Bearer " + token,
                    },
                });

                if (!response.ok) {
                    if (response.status === 401) {
                        localStorage.removeItem("token");
                        this.$router.push("/login");
                        return;
                    }
                    throw new Error("Статус ответа: ", response.status);
                }

                this.showToaster = true;
                this.toasterText = "Пост успешно удален";

                this.posts = this.posts.filter((post) => post.id !== postId);
                setTimeout(() => {
                    this.showToaster = false;
                    this.toasterText = null;
                }, 2000);
            } catch (e) {
                console.log("Ошибка при удалении поста", e);
            }
        },
        async updatePost(post) {
            try {
                const token = localStorage.getItem("token");
                const title = post.title.trim();
                const description = post.description.trim();

                if (title.length < 10) {
                    this.errorTitle = "Значение должно содержать минимум 10 символов";
                    return;
                }

                if (title.length > 50) {
                    this.errorTitle = "Значение должно быть не более 50 символов";
                    return;
                }

                if (description.length < 10) {
                    this.errorDescription = "Значение должно содержать минимум 10 символов";
                    return;
                }

                const newPost = {
                    id: post.id,
                    title: title,
                    description: description,
                };

                const response = await fetch(`${API_URL}/news/update`, {
                    method: "PUT",
                    body: JSON.stringify(newPost),
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + token,
                    },
                });

                if (!response.ok) {
                    if (response.status === 400) {
                        this.errorText = "Пост с таким названием уже существует";
                        return;
                    }
                    if (response.status === 401) {
                        localStorage.removeItem("token");
                        this.$router.push("/login");
                        return;
                    }
                }

                this.updateModalVisible = false;
                this.errorText = "";
                this.errorTitle = "";
                this.errorDescription = "";
                this.showToaster = true;
                this.toasterText = "Пост успешно обновлен";
                this.getPostList();

                setTimeout(() => {
                    this.showToaster = false;
                    this.toasterText = null;
                }, 2000);
            } catch (e) {
                console.log("Ошибка при обновлении поста", e);
            }
        },
        showCreateModal() {
            this.createModalVisible = true;
        },
        showUpdateModal(post) {
            this.updateModalVisible = true;
            this.currentPost = post;
        },
        closeCreateModal(show) {
            this.createModalVisible = show;
            this.errorText = "";
            this.errorTitle = "";
            this.errorDescription = "";
        },
        closeUpdateModal(show) {
            this.updateModalVisible = show;
            this.errorText = "";
            this.errorTitle = "";
            this.errorDescription = "";
            this.currentPost = null;
        },
    },
    mounted() {
        this.getPostList();
    },
};
</script>

<style lang="less">
.news {
    position: relative;
    &__container {
        display: flex;
        flex-direction: column;
        row-gap: 60px;
    }

    &__button {
        margin-left: auto;
    }
}

.toaster {
    display: flex;
    justify-content: center;
    position: absolute;
    top: -40px;
    z-index: 10;
    color: @green;

    span {
        padding: 10px 20px;
        background-color: @light_green;
        border-radius: 10px;
    }
}

.modal-move,
.modal-enter-active,
.modal-leave-active {
    transition: all 0.4s ease;
}
.modal-enter-from,
.modal-leave-to {
    opacity: 0;
    transform: translateY(-50px);
}
</style>
