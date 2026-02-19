import { useEffect } from "react";
import styles from "./Post.module.scss";
import { postsStore } from "../../store/posts.store";
import { observer } from "mobx-react-lite";
import { Form } from "../Form/index";

export const Posts = observer(() => {
  const { loading, posts, getAll, deletePost } = postsStore;

  useEffect(() => {
    getAll();
  }, [getAll]);

  const handleDelete = async (id: string) => {
    const isDeleted = confirm("Вы точно хотите удалить этот пост?");
    if (!isDeleted) return;
    deletePost(id);
  };

  return (
    <div className={styles.container}>
      <h1>Все посты сообщества</h1>
      <ul className={styles.posts}>
        {loading && <p>Идёт загрузка...</p>}
        {posts.map((post) => (
          <li className={styles.posts__item} key={post.id}>
            <h2>{post.author}</h2>
            <p className={styles.description}>{post.post}</p>
            <div className={styles.dateAndBtn}>
              <p className={styles.date}>{post.createdDate}</p>
              <button
                className={styles.deleteButton}
                onClick={() => handleDelete(post.id)}
              >
                Удалить пост
              </button>
            </div>
          </li>
        ))}
      </ul>
      <Form />
    </div>
  );
});
