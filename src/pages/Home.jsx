import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import api from "../services/api";

export default function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/events").then(res => setEvents(res.data));
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h2>📅 Prossimi Raduni</h2>
      </div>
      {events.map(ev => (
        <EventCard key={ev.id} event={ev} />
      ))}
    </div>
  );
}
