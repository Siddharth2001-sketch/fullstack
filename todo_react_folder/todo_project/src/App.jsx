import { useState } from "react";
import Login from "./pages/Login.jsx";
import Signup from "./pages/signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  const [userId, setUserId] = useState(localStorage.getItem("userId") || "");

  const handleLogin = (id) => setUserId(id);
  const handleLogout = () => setUserId("");

  return (
    <div>
      {!userId && (
        <div>
          <h1>To-Do App</h1>
          <Login onLogin={handleLogin} />
          <Signup onSignup={handleLogin} />
        </div>
      )}
      {userId && <Dashboard userId={userId} onLogout={handleLogout} />}
    </div>
  );
}
