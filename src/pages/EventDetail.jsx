import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    api.get(`/events/${id}`).then(res => setEvent(res.data));
  }, [id]);

  if (!event) return <p className="container">Caricamento...</p>;

  return (
    <div className="container">
      <img src={event.image} style={{width:'100%', borderRadius:8, maxHeight:360, objectFit:'cover'}} alt="" />
      <h1 style={{marginTop:12}}>{event.title}</h1>
      <p>📍 {event.location}</p>
      <p>📆 {event.date}</p>
      <p style={{marginTop:20}}>{event.description}</p>
    </div>
  );
}
