import styles from "./style.module.css";
import Post from "../post/";

function PostList({ posts, handleDelete, onNext, isLastPage }) {
  return (
    <div className={styles.postList}>
      <h2>Список постов</h2>
      {posts.map((post) => {
        return (
          <Post
            key={post.id}
            id={post.id}
            title={post.title}
            content={post.text}
            onDelete={handleDelete}
          />
        );
      })}
      <button onClick={onNext} disabled={isLastPage}>
        Далее
      </button>
    </div>
  );
}
export default PostList;
