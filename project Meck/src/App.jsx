import "./App.css";
import Header from "./components/header";
import PostList from "./components/postList";
import PostForm from "./components/postForm";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://6b127c24346a7b14ea751923.mockapi.io/posts")
      .then((response) => {
        const posts = response.data;
        setPosts(posts);
      });
  }, []);

  function handleDelete(id) {
    axios
      .delete(`https://6b127c24346a7b14ea751923.mockapi.io/posts/${id}`)
      .then(() => {
        setPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));
      });
  }

  return (
    <div className="app">
      <Header />
      <div className="main">
        <PostList posts={posts} handleDelete={handleDelete} />
        <PostForm setPosts={setPosts} />
      </div>
    </div>
  );
}

export default App;
