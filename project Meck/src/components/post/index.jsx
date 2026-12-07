import styles from "./style.module.css";
import PersonIcon from "../../assets/icons/person-icon.svg";

function Post({ title, content, onDelete, id }) {
  return (
    <div className={styles.post}>
      <div className={styles.postUser}>
        <img src={PersonIcon} alt="Person Icon" />
        <p>User Logo</p>
      </div>
      <div className={styles.postContent}>
        <h2>{title}</h2>
        <p>{content}</p>
      </div>
      <div className={styles.postFunctionality}>
        <p>id:{id}</p>
        <button onClick={() => onDelete(id)}>Удалить</button>
      </div>
    </div>
  );
}
export default Post;
