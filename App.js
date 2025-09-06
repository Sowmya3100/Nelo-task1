import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}
// frontend/App.js
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate, useNavigate } from "react-router-dom";

function Navbar({ onLogout }) {
  return (
    <div className="flex justify-between items-center bg-blue-600 p-4 text-white">
      <h1 className="text-xl font-bold">NELO</h1>
      <div className="relative">
        <button className="bg-blue-800 px-4 py-2 rounded">Profile ⬇</button>
        <div className="absolute right-0 mt-2 bg-white text-black shadow rounded w-32">
          <button
            onClick={onLogout}
            className="block w-full px-4 py-2 hover:bg-gray-200 text-left"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

function Home() {
  return <h2 className="text-center mt-10 text-2xl">Welcome to NELO</h2>;
}

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
      const data = await res.json();
      localStorage.setItem("token", data.token);
      onLogin();
      navigate("/");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl mb-4">Login</h2>
      <input
        className="border p-2 mb-2"
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        className="border p-2 mb-2"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={handleLogin}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Login
      </button>
    </div>
  );
}

function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuth(false);
  };

  return (
    <Router>
      {isAuth && <Navbar onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/"
          element={isAuth ? <Home /> : <Navigate to="/login" />}
        />
        <Route path="/login" element={<Login onLogin={() => setIsAuth(true)} />} />
      </Routes>
    </Router>
  );
}

export default App;

export default App;
