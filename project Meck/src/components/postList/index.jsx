import styles from "./style.module.css";
import Post from "../post/";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const LIMIT = 9;

function PostList() {
  const [allPosts, setAllPosts] = useState([]);
  const [currentPosts, setCurrentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  async function fetchPosts() {
    try {
      const response = await axios.get(
        "https://6b127c24346a7b14ea751923.mockapi.io/posts",
      );
      setAllPosts(response.data);
      setCurrentPosts(response.data.slice(0, LIMIT));
    } catch (err) {
      setError("Не удалось загрузить посты");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  function loadMorePosts() {
    const nextPage = page + 1;
    const start = (nextPage - 1) * LIMIT;
    const end = start + LIMIT;

    setPage(nextPage);
    setCurrentPosts(allPosts.slice(start, end));
  }

  function handleDelete(id) {
    axios
      .delete(`https://6b127c24346a7b14ea751923.mockapi.io/posts/${id}`)
      .then(() => {
        const updated = allPosts.filter((post) => post.id !== id);
        const lastPage = Math.max(1, Math.ceil(updated.length / LIMIT));
        const newPage = Math.min(page, lastPage);
        const start = (newPage - 1) * LIMIT;

        setAllPosts(updated);
        setPage(newPage);
        setCurrentPosts(updated.slice(start, start + LIMIT));
      })
      .catch((err) => console.error(err));
  }
  return (
    <div className={styles.postList}>
      <h2>Список постов</h2>
      {currentPosts.map((post) => {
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
      {page * LIMIT < allPosts.length && (
        <button onClick={loadMorePosts}>Далее</button>
      )}
    </div>
  );
}
export default PostList;
