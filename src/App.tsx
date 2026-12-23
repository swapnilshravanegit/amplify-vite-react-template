import { useState } from "react";

interface Todo {
  id: number;
  content: string;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  function createTodo() {
    const text = window.prompt("Todo content");
    if (text) {
      setTodos([...todos, { id: Date.now(), content: text }]);
    }
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Codemy todos</h1>
      <button onClick={createTodo}>+ new</button>
      <ul style={{ listStyle: "none", padding: 0, marginTop: "1rem" }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "8px",
            }}
          >
            <span>{todo.content}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: "1.5rem" }}>
        🥳 App successfully hosted! Backend will connect once AWS verification completes.
      </div>
    </main>
  );
}

export default App;

export default App;
