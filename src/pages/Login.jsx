import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = () => {
  if (
    email === "admin@gmail.com" &&
    password === "12345"
  ) {
    localStorage.setItem("role", "admin");
    alert("Admin Login Success");
    navigate("/admin");
    return;
  }

  if (
    email === "channel@gmail.com" &&
    password === "12345"
  ) {
    localStorage.setItem("role", "channel");
    alert("Channel Login Success");
    navigate("/channel");
    return;
  }

  if (
    email === "ranjith@gmail.com" &&
    password === "12345"
  ) {
    localStorage.setItem("role", "user");
    alert("User Login Success");
    navigate("/");
    return;
  }

  alert("Invalid Credentials");
};

return ( <div className="min-h-screen flex items-center justify-center bg-black"> <div className="bg-[#111827] p-8 rounded-2xl w-[350px]"> <h1 className="text-white text-3xl font-bold mb-6">
Login </h1>

    <input
      type="email"
      placeholder="Email"
      className="w-full p-3 rounded-lg mb-4"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Password"
      className="w-full p-3 rounded-lg mb-4"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button
      onClick={handleLogin}
      className="w-full bg-cyan-500 text-white p-3 rounded-lg"
    >
      Login
    </button>
  </div>
</div>

);
}

export default Login;
