import styles from "./style.module.css";
import Post from "../post/";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://6b127c24346a7b14ea751923.mockapi.io/posts")
      .then((response) => {
        const posts = response.data;
        setPosts(posts);
      });
  }, []);

  return (
    <div className={styles.postList}>
      <h2>Список постов</h2>
      {posts.map((post) => {
        return <Post key={post.id} post={post} />;
      })}
      <button>Далее</button>
    </div>
  );
}
export default PostList;
