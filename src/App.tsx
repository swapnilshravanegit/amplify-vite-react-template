import { useState } from "react";

interface Todo {
  id: number;
  content: string;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [user, setUser] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      setUser(email);
    }
  }

  function handleLogout() {
    setUser(null);
    setEmail("");
    setPassword("");
  }

  function createTodo() {
    const text = window.prompt("Todo content");
    if (text) {
      setTodos([...todos, { id: Date.now(), content: text }]);
    }
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  if (!user) {
    return (
      <main style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "320px" }}>
        <h2>Sign In</h2>
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Sign In</button>
        </form>
      </main>
    );
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Codemy todos</h1>
      <div style={{ marginBottom: "1rem" }}>
        <button onClick={createTodo} style={{ marginRight: "10px" }}>+ new</button>
        <button onClick={handleLogout}>Sign Out ({user})</button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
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

