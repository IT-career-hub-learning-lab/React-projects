import "./App.css";
import Header from "./components/header";
import PostList from "./components/postList";
import PostForm from "./components/postForm";

function App() {
  return (
    <div className="app">
      <Header />
      <div className="main">
        <PostList />
        <PostForm />
      </div>
    </div>
  );
}

export default App;
