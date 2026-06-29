import { MapPin, MessageCircle, Navigation } from "lucide-react";
import { restaurant } from "../data";

export default function Location() {
  return (
    <section className="section location-section" id="ubicacion">
      <div className="container location-grid">
        <div className="location-copy">
          <span className="section-label">Mapa</span>
          <h2>Estamos en Paraísos del Colli, Guadalajara.</h2>
          <p>{restaurant.address}</p>
          <div className="location-actions">
            <a className="btn btn-primary" href={restaurant.mapsUrl} target="_blank" rel="noreferrer"><Navigation size={18} /> Abrir Google Maps</a>
            <a className="btn btn-dark" href={restaurant.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
          </div>
          <small><MapPin size={15} /> Coordenadas aproximadas: 20.647763, -103.4478626</small>
        </div>
        <iframe title="Mapa de Tortas ahogadas y carnitas El Cucuchi" src={restaurant.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}
