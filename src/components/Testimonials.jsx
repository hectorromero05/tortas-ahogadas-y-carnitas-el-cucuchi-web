import { Star } from "lucide-react";
import { restaurant } from "../data";

const testimonials = [
  "Nuevo punto para probar tortas ahogadas con sabor de barrio y servicio directo.",
  "Ideal para pedir rápido por WhatsApp y pasar por unas carnitas bien servidas.",
  "Ubicación práctica en Paraísos del Colli para resolver el antojo tapatío.",
];

export default function Testimonials() {
  return (
    <section className="section testimonials container" id="resenas">
      <div className="section-heading centered">
        <span className="section-label">Reseñas</span>
        <h2>Calificación destacada en Google Maps</h2>
        <p>Rating actual mostrado: {restaurant.rating} · {restaurant.reviews}. Invitamos a cada cliente a compartir su experiencia.</p>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((text) => <article className="testimonial" key={text}><div className="stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={17} fill="currentColor" />)}</div><p>“{text}”</p><strong>Cliente local</strong></article>)}
      </div>
    </section>
  );
}
