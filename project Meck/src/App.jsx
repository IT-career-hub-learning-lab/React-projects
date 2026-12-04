import "./App.css";
import Header from "./components/header";
import PostList from "./components/postList";
import PostForm from "./components/postForm";

function App() {
  return (
    <div className="App">
      <Header />
      <PostList />
      <PostForm />
    </div>
  );
}

export default App;
