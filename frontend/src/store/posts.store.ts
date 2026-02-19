import { makeAutoObservable, runInAction } from "mobx";
import type { ICreatePost, IPosts } from "../types/posts.types";
import api from "../utils/postsApi";

export class PostsStore {
  private _posts: IPosts[] = [];
  loading: boolean = false;

  get posts() {
    return this._posts;
  }

  constructor() {
    makeAutoObservable(this, {});
  }

  getAll = async () => {
    this.loading = true;

    try {
      const result = await api.fetchPosts();
      runInAction(() => (this._posts = result));
    } catch (error) {
      console.log(`Ошибка загрузки данных: ${error}`);
      runInAction(() => (this.loading = false));
    } finally {
      runInAction(() => (this.loading = false));
    }
  };

  addPost = async (data: ICreatePost) => {
    try {
      const newPost = await api.createPost(data);
      console.log(newPost);
      runInAction(() => (this._posts = [...this._posts, newPost.post]));
    } catch (error) {
      console.log(`Ошибка создания поста: ${error}`);
    }
  };

  deletePost = async (id: string) => {
    try {
      await api.deletePost(id);
      runInAction(
        () => (this._posts = this._posts.filter((post) => post.id !== id)),
      );
    } catch (error) {
      alert(`Произошла ошибка при удалении поста: ${error}`);
    }
  };
}

export const postsStore = new PostsStore();
