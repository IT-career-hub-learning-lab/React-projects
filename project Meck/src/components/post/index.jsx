import styles from "./style.module.css";
import PersonIcon from "../../assets/icons/person-icon.svg";

function Post({ post }) {
  return (
    <div className={styles.post}>
      <div className={styles.postUser}>
        <img src={PersonIcon} alt="Person Icon" />
        <p>User Logo</p>
      </div>
      <div className={styles.postContent}>
        <h2>{post.title}</h2>
        <p>{post.content}</p>
      </div>
      <div className={styles.postFunctionality}>
        <p>id:{post.id}</p>
        <button>Удалить</button>
      </div>
    </div>
  );
}
export default Post;
