import { restaurant } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><h2>Tortas ahogadas y carnitas El Cucuchi</h2><p>Sabor tapatío, carnitas bien servidas y pedidos fáciles por WhatsApp.</p></div>
        <div><h3>Contacto</h3><p>{restaurant.phone}</p><p>{restaurant.address}</p></div>
        <div><h3>Accesos</h3><a href="#menu">Menú</a><a href="#galeria">Galería</a><a href="#ubicacion">Ubicación</a></div>
      </div>
      <p className="copyright">© 2026 El Cucuchi. Landing desarrollada para presencia digital local.</p>
    </footer>
  );
}
