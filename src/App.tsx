import { useState } from "react";

interface Todo {
  id: number;
  content: string;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [user, setUser] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accounts, setAccounts] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (isSignUp) {
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (accounts[email]) {
        setError("Account already exists. Please Sign In.");
        return;
      }
      setAccounts({ ...accounts, [email]: password });
      setUser(email);
    } else {
      if (accounts[email] && accounts[email] === password) {
        setUser(email);
      } else if (Object.keys(accounts).length === 0) {
        setError("No account found. Please click 'Create Account' first.");
      } else {
        setError("Incorrect email or password.");
      }
    }
  }

  function handleLogout() {
    setUser(null);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setError("");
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
      <main
        style={{
          padding: "2rem",
          fontFamily: "sans-serif",
          maxWidth: "360px",
          margin: "3rem auto",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <div style={{ display: "flex", marginBottom: "1.5rem", borderBottom: "1px solid #ddd" }}>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(false);
              setError("");
            }}
            style={{
              flex: 1,
              padding: "10px",
              border: "none",
              background: "none",
              fontWeight: !isSignUp ? "bold" : "normal",
              borderBottom: !isSignUp ? "2px solid #047d95" : "none",
              cursor: "pointer",
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(true);
              setError("");
            }}
            style={{
              flex: 1,
              padding: "10px",
              border: "none",
              background: "none",
              fontWeight: isSignUp ? "bold" : "normal",
              borderBottom: isSignUp ? "2px solid #047d95" : "none",
              cursor: "pointer",
            }}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
          {isSignUp && (
            <input
              type="password"
              placeholder="Confirm your Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
            />
          )}

          {error && <div style={{ color: "red", fontSize: "0.9rem" }}>{error}</div>}

          <button
            type="submit"
            style={{
              padding: "10px",
              backgroundColor: "#047d95",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {isSignUp ? "Create Account" : "Sign In"}
          </button>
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
