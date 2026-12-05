import styles from "./style.module.css";
import Post from "../post/";

function PostList({ posts, handleDelete }) {
  return (
    <div className={styles.postList}>
      <h2>Список постов</h2>
      {posts.map((post) => {
        return <Post key={post.id} post={post} handleDelete={handleDelete} />;
      })}
      <button>Далее</button>
    </div>
  );
}
export default PostList;
