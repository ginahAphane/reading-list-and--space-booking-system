import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Register failed");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required style={{ display: "block", width: "100%", marginBottom: 10, padding: 10 }} />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required style={{ display: "block", width: "100%", marginBottom: 10, padding: 10 }} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required style={{ display: "block", width: "100%", marginBottom: 10, padding: 10 }} />
      <button type="submit" style={{ padding: "10px 20px" }}>Register</button>
    </form>
  );
}
