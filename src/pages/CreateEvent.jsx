import CreateEventForm from "../components/CreateEventForm";

export default function CreateEvent() {
  return (
    <div className="container">
      <h2 style={{marginTop:12}}>➕ Crea un nuovo raduno</h2>
      <CreateEventForm />
    </div>
  );
}
