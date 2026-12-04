import styles from "./style.module.css";
import PersonIcon from "../../assets/icons/person-icon.svg";
import { useForm } from "react-hook-form";
import axios from "axios";
function PostForm({ setPosts }) {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    axios
      .post("https://6b127c24346a7b14ea751923.mockapi.io/posts", data)
      .then((response) => {
        setPosts((prevPosts) => [...prevPosts, response.data]);
      });
  };

  return (
    <div>
      <h2>Создать пост</h2>
      <img src={PersonIcon} alt="Person Icon" />
      <form className={styles.postForm} onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="title">Заголовок</label>
        <input
          id="title"
          type="text"
          placeholder="Заголовок"
         {...register("title")}
        />
        <label htmlFor="content">Текст поста</label>
        <textarea
          id="content"
          placeholder="Введите текст..."
         {...register("content")}
        ></textarea>
        <button type="submit">Публикация</button>
      </form>
    </div>
  );
}
export default PostForm;
