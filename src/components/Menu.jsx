import { menuItems } from "../data";

export default function Menu() {
  return (
    <section className="section menu-section" id="menu">
      <div className="container section-heading centered">
        <span className="section-label">Menú</span>
        <h2>Antojos bien servidos, listos para bañar en salsa.</h2>
        <p>Precios de referencia para demo. Confirma disponibilidad y promociones del día por WhatsApp.</p>
      </div>
      <div className="menu-grid container">
        {menuItems.map((item) => (
          <article className="menu-card" key={item.name}>
            <div><h3>{item.name}</h3><p>{item.description}</p></div>
            <strong>{item.price}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
