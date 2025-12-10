import { useState } from "react";
import axios from "axios";
import API from "../api";  // Correct


export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const res = await axios.post(`${API}/Signup/`, { username, password });
      alert(res.data.msg);
      setUsername("");
      setPassword("");
    } catch (err) {
      console.error(err.response?.data || err);
      alert(err.response?.data?.username || "Error");
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSignup}>Signup</button>
    </div>
  );
}
