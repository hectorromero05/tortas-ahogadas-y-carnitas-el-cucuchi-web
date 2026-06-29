import { Clock, HeartHandshake, MapPinned, Utensils } from "lucide-react";
import { restaurant, specialties } from "../data";

export default function About() {
  return (
    <>
      <section className="quick-info container" aria-label="Información clave">
        <article><MapPinned /><span>Dirección</span><strong>{restaurant.address}</strong></article>
        <article><Clock /><span>Horario</span><strong>{restaurant.hours}</strong></article>
        <article><HeartHandshake /><span>Reservaciones</span><strong>WhatsApp directo</strong></article>
      </section>
      <section className="section about container" id="historia">
        <div className="section-copy">
          <span className="section-label">Historia</span>
          <h2>Un rincón sencillo, limpio y sabroso para comer como en Guadalajara.</h2>
          <p>El Cucuchi nace para servir tortas ahogadas y carnitas sin complicaciones: porciones generosas, salsa con carácter y la confianza de pedir rápido desde el celular.</p>
        </div>
        <div className="specialty-panel" id="especialidades">
          <div className="panel-icon"><Utensils /></div>
          <h3>Especialidades de la casa</h3>
          <ul>{specialties.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
