import { ArrowRight, Flame, MapPin, Star } from "lucide-react";
import { restaurant } from "../data";

export default function Hero() {
  return (
    <header className="hero" id="inicio">
      <div className="hero-backdrop" />
      <div className="hero-grid container">
        <div className="hero-copy reveal-up">
          <span className="eyebrow"><Flame size={16} /> Sabor tapatío hecho al momento</span>
          <h1>Tortas ahogadas y carnitas con alma de barrio en Guadalajara.</h1>
          <p>Ven por una torta bien bañada, carnitas doraditas y salsas de la casa. Ubicación fácil, atención directa y pedidos por WhatsApp.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={restaurant.whatsappUrl} target="_blank" rel="noreferrer">Reservar o pedir <ArrowRight size={18} /></a>
            <a className="btn btn-ghost" href={restaurant.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={18} /> Cómo llegar</a>
          </div>
        </div>
        <aside className="hero-card reveal-up" aria-label="Resumen del restaurante">
          <div className="rating-badge"><Star fill="currentColor" size={18} /> {restaurant.rating}</div>
          <h2>La parada obligada para antojo ahogado.</h2>
          <p>{restaurant.address}</p>
          <div className="hero-card-row"><span>Teléfono</span><strong>{restaurant.phone}</strong></div>
          <div className="hero-card-row"><span>Horario</span><strong>{restaurant.hours}</strong></div>
        </aside>
      </div>
    </header>
  );
}
