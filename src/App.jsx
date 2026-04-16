import { useEffect, useState } from "react";
import "./App.css";
import styles from "./app.module.css";

function App() {
  const [todos, setTodos] = useState(null);
  const [postId, setPostId] = useState("");
  const [isLoader, setIsLoader] = useState(false);

  useEffect(() => {
    if (!postId) return;

    setIsLoader(true);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((loadedData) => loadedData.json())
      .then((loadedPost) => {
        if (!loadedPost.id) {
          setTodos(undefined);
        } else {
          setTodos(loadedPost);
        }
      })
      .finally(() => {
        setIsLoader(false);
      });
  }, [postId]);

  return (
    <div className={styles.app}>
      <input
        type="number"
        value={postId}
        onChange={(e) => setPostId(e.target.value)}
        placeholder="Введите ID поста"
        min="1"
      />
      {isLoader ? (
        <div>Загрузка...</div>
      ) : todos ? (
        <div>
          <h3>{todos.title}</h3>
          <p>{todos.body}</p>
        </div>
      ) : todos === undefined ? (
        <div>Пост не найден</div>
      ) : null}
    </div>
  );
}

export default App;
