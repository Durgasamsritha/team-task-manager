import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [msg, setMsg] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.success) {
      setLoggedIn(true);
    } else {
      setMsg("Invalid Login ❌");
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setEmail("");
    setPassword("");
    setMsg("");
  };

  if (loggedIn) {
    return (
      <div
        style={{
          padding: "40px",
          fontFamily: "Arial",
          background: "#f3f4f6",
          minHeight: "100vh"
        }}
      >
        <h1>Dashboard</h1>
        <h3>Welcome Admin 👋</h3>

        <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
          <div style={cardStyle}>Total Tasks: 12</div>
          <div style={cardStyle}>Pending: 5</div>
          <div style={cardStyle}>Completed: 7</div>
        </div>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "30px",
            padding: "10px 20px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(to right,#2563eb,#3b82f6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          width: "320px"
        }}
      >
        <h2>Team Task Manager</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            background: "#2563eb",
            color: "white",
            border: "none"
          }}
        >
          Login
        </button>

        <p>{msg}</p>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

export default App;