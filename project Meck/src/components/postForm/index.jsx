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
      });
  };

  return (
    <div>
      <h2>Создать пост</h2>
      <form className={styles.postForm} onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="title">Заголовок</label>
        <img src={PersonIcon} alt="Person Icon" />
        <input
          id="title"
          type="text"
          placeholder="Заголовок"
          {...register("title")}
        />

        <label htmlFor="text">Текст поста</label>
        <textarea
          id="text"
          placeholder="Введите текст..."
          {...register("text")}
        ></textarea>
        <button type="submit">Публикация</button>
      </form>
    </div>
  );
}
export default PostForm;
