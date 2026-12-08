import styles from "./style.module.css";
import Post from "../post/";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const LIMIT = 3;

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
    } catch (error) {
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
  function loadPreviousPosts() {
    const prevPage = page - 1;
    const start = (prevPage - 1) * LIMIT;
    const end = start + LIMIT;

    setPage(prevPage);
    setCurrentPosts(allPosts.slice(start, end));
  }

  async function handleDelete(id) {
    try {
      await axios.delete(
        `https://6b127c24346a7b14ea751923.mockapi.io/posts/${id}`,
      );

      const updated = allPosts.filter((post) => post.id !== id);
      // для сохранения текущей страницы после удаления поста, нужно пересчитать количество страниц и
      // установить текущую страницу в пределах допустимого диапазона
      const lastPage = Math.max(1, Math.ceil(updated.length / LIMIT));
      const newPage = Math.min(page, lastPage);

      const start = (newPage - 1) * LIMIT;

      setAllPosts(updated);
      setPage(newPage);
      setCurrentPosts(updated.slice(start, start + LIMIT));
    } catch (err) {
      console.error("Помилка видалення:", err);
    }
  }

  return (
    <div className={styles.postList}>
      <h2>Список постов</h2>

      {loading && <p className={styles.loading}>Загрузка постов...</p>}

      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && (
        <>
          {currentPosts.map((post) => (
            <Post
              key={post.id}
              id={post.id}
              title={post.title}
              content={post.text}
              onDelete={handleDelete}
            />
          ))}
          <div className={styles.buttons}>
            {page > 1 && <button onClick={loadPreviousPosts}>Назад</button>}
            {page * LIMIT < allPosts.length && (
              <button onClick={loadMorePosts}>Далее</button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
export default PostList;

//С create - POST
//R read - GET
//U update - PUT/PATCH
//D delete - DELETE
