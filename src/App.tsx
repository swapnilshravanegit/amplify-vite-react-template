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
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.content}</li>
        ))}
      </ul>
      <div>
        🥳 App successfully hosted! Backend will connect once AWS verification completes.
      </div>
    </main>
  );
}

export default App;
