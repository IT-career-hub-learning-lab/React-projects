import styles from "./style.module.css";
import PersonIcon from "../../assets/icons/person-icon.svg";
import PropTypes from "prop-types";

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
Post.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  id: PropTypes.string,
};
export default Post;
