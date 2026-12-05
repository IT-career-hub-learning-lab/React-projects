import styles from "./style.module.css";
import PersonIcon from "../../assets/icons/person-icon.svg";
import { useForm } from "react-hook-form";
import axios from "axios";

function PostForm({ setPosts }) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    axios
      .post("https://6b127c24346a7b14ea751923.mockapi.io/posts", data)
      .then((response) => {
        setPosts((prevPosts) => [...prevPosts, response.data]);
        reset();
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className={styles.panel}>
      <h2>Написать пост</h2>
      <div className={styles.card}>
        <img src={PersonIcon} alt="Person Icon" />
        <form className={styles.postForm} onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.fields}>
            <label htmlFor="title">Заголовок</label>
            <input id="title" placeholder="Заголовок" {...register("title")} />
            <label htmlFor="text">Текст поста</label>
            <textarea
              id="text"
              placeholder="Введите текст..."
              {...register("text")}
            />
          </div>
          <button type="submit">Публикация</button>
        </form>
      </div>
    </div>
  );
}

export default PostForm;
