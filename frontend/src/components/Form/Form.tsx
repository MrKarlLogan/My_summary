import { useReducer, type FormEvent } from "react";
import { postsStore } from "../../store/posts.store";
import styles from "./Form.module.scss";

export const Form = () => {
  const { addPost } = postsStore;
  const [newForm, setNewForm] = useReducer((prev) => !prev, false);

  const handleSubmitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    const data = {
      author: form.author.value,
      post: form.post.value,
    };

    if (data.author === "" || data.post === "")
      return alert("Заполните пустые поля и повторите попытку");

    addPost(data);

    form.author.value = "";
    form.post.value = "";

    setNewForm();
  };

  return (
    <div className={styles.formContainer}>
      {newForm && (
        <form className={styles.form} onSubmit={handleSubmitForm}>
          <label className={styles.labelAuthor}>
            <input
              autoComplete="off"
              type="text"
              placeholder="Автор"
              name="author"
            />
          </label>
          <label className={styles.labelPost}>
            <input
              autoComplete="off"
              type="text"
              placeholder="Пост"
              name="post"
            />
          </label>
          <button className={styles.formButton} type="submit">
            Создать пост
          </button>
        </form>
      )}
      <button className={styles.createButton} onClick={setNewForm}>
        {newForm ? "Закрыть" : "Новый пост"}
      </button>
    </div>
  );
};
