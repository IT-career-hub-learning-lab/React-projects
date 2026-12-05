import "./App.css";
import Header from "./components/header";
import PostList from "./components/postList";
import PostForm from "./components/postForm";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const Limit = 9;

function App() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [isLastPage, setIsLastPage] = useState(true);

  useEffect(() => {
    axios
      .get("https://6b127c24346a7b14ea751923.mockapi.io/posts", {
        params: { page: page, limit: Limit },
      })
      .then((response) => {
        const posts = response.data;
        setPosts(posts);
      })
      .catch((error) => console.error(error));
    axios
      .get("https://6b127c24346a7b14ea751923.mockapi.io/posts", {
        params: { page: page + 1, limit: 12 },
      })
      .then((response) => setIsLastPage(response.data.length === 0))
      .catch((error) => console.error(error));
  }, [page]);

  function handleDelete(id) {
    axios
      .delete(`https://6b127c24346a7b14ea751923.mockapi.io/posts/${id}`)
      .then(() => {
        setPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));
      });
  }

  function handleNext() {
    setPage((prevPage) => prevPage + 1);
  }

  return (
    <div className="app">
      <Header />
      <div className="main">
        <PostList
          posts={posts}
          handleDelete={handleDelete}
          onNext={handleNext}
          isLastPage={isLastPage}
        />
        <PostForm setPosts={setPosts} />
      </div>
    </div>
  );
}

export default App;
