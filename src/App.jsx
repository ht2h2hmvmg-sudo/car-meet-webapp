import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreateEvent from "./pages/CreateEvent";
import EventDetail from "./pages/EventDetail";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crea-evento" element={<CreateEvent />} />
        <Route path="/evento/:id" element={<EventDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
