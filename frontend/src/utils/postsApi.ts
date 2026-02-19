import type { ICreatePost } from "../types/posts.types";

const api = {
  async fetchPosts() {
    const response = await fetch("http://localhost:3000/posts/");
    const data = await response.json();

    if (!data) throw new Error("Не удалось загрузить посты");

    return data;
  },

  async createPost(data: ICreatePost) {
    if (!data) throw new Error("Отсутствуют данные для создания поста");

    const response = await fetch("http://localhost:3000/posts/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const newPost = response.json();
    return newPost;
  },

  async deletePost(id: string) {
    const response = await fetch(`http://localhost:3000/posts/${id}`, {
      method: "DELETE",
    });

    const deletePost = await response.json();
    return deletePost;
  },
};

export default api;
