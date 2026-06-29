import { MapPin, MessageCircle } from "lucide-react";
import { restaurant } from "../data";

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <a className="brand" href="#inicio" aria-label="Ir al inicio">
        <img src="/logo.png" alt="Logo El Cucuchi" onError={(event) => event.currentTarget.style.display = "none"} />
        <span>El Cucuchi</span>
      </a>
      <div className="nav-links">
        <a href="#historia">Historia</a>
        <a href="#especialidades">Especialidades</a>
        <a href="#menu">Menú</a>
        <a href="#ubicacion">Ubicación</a>
      </div>
      <div className="nav-actions">
        <a className="icon-link" href={restaurant.mapsUrl} target="_blank" rel="noreferrer" aria-label="Abrir Google Maps"><MapPin size={18} /></a>
        <a className="nav-cta" href={restaurant.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Pedir</a>
      </div>
    </nav>
  );
}
