import { useState } from "react";
import api from "../services/api";

export default function CreateEventForm() {
  const [form, setForm] = useState({
    title: "",
    location: "",
    date: "",
    image: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/events", form).then(() => {
      alert("Evento creato!");
      window.location.href = "/";
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{display:'grid', gap:10, maxWidth:600}}>
      <input name="title" placeholder="Titolo evento" onChange={handleChange} required />
      <input name="location" placeholder="Luogo" onChange={handleChange} required />
      <input name="date" type="date" onChange={handleChange} required />
      <input name="image" placeholder="URL immagine" onChange={handleChange} />
      <button type="submit" className="btn">Crea Evento</button>
    </form>
  );
}
