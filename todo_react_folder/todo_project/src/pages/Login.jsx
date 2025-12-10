import API from "../api";

export default function Login({ onLogin }) {
  const handleLogin = async () => {
    const username = prompt("Username:");
    const password = prompt("Password:");
    try {
      const res = await API.post("/login/", { username, password });
      if (res.data.userId) {
        localStorage.setItem("userId", res.data.userId);
        onLogin(res.data.userId);
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  return <button onClick={handleLogin}>Login</button>;
}
