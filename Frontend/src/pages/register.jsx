import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
console.log("REGISTER COMPONENT LOADED");

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
  console.log("CLICKED REGISTER");
    try {
      const res = await axios.post("http://localhost:5001/api/auth/register", {
  email,
  password,
});

      alert(res.data.message);

      // ✅ After register → go to login
      navigate("/");

    } catch (err) {
  console.log("FULL ERROR:", err); // 👈 ADD THIS
  console.log("RESPONSE:", err.response); // 👈 ADD
  alert(err.response?.data?.message || err.message);
}
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Register</h2>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleRegister}>Register</button>

      <br /><br />

      <button onClick={() => navigate("/")}>
        Already have an account? Login
      </button>
    </div>
  );
}

export default Register;