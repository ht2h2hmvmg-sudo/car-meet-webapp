import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <Link to={`/evento/${event.id}`} className="card">
      <img className="cover" src={event.image} alt="" />
      <div>
        <h3>{event.title}</h3>
        <p style={{margin:'6px 0'}}>{event.location}</p>
        <p>📆 {event.date}</p>
      </div>
    </Link>
  );
}
