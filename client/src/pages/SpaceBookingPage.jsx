import { useState } from "react";

export default function SpaceBookingPage() {
  const [form, setForm] = useState({ space: "", date: "", startTime: "", endTime: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:3000/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.status === 409) {
        setMessage("That slot is already booked. Please choose another time.");
        return;
      }
      if (!res.ok) throw new Error(data.message || "Booking failed");
      setMessage("Booking successful!");
      setForm({ space: "", date: "", startTime: "", endTime: "" });
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 450, margin: "40px auto" }}>
      <h2>Book a Study Space</h2>
      {message && <p>{message}</p>}
      <select name="space" value={form.space} onChange={handleChange} required style={{ display: "block", width: "100%", marginBottom: 10, padding: 10 }}>
        <option value="">Select Space</option>
        <option value="Study Room 1">Study Room 1</option>
        <option value="Study Room 2">Study Room 2</option>
        <option value="Computer Lab">Computer Lab</option>
        <option value="Quiet Zone">Quiet Zone</option>
      </select>
      <input name="date" type="date" value={form.date} onChange={handleChange} required style={{ display: "block", width: "100%", marginBottom: 10, padding: 10 }} />
      <input name="startTime" type="time" value={form.startTime} onChange={handleChange} required style={{ display: "block", width: "100%", marginBottom: 10, padding: 10 }} />
      <input name="endTime" type="time" value={form.endTime} onChange={handleChange} required style={{ display: "block", width: "100%", marginBottom: 10, padding: 10 }} />
      <button type="submit" style={{ padding: "10px 20px" }}>Book Space</button>
    </form>
  );
}