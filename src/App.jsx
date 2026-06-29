import "./App.css";
import About from "./components/About";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Location from "./components/Location";
import Menu from "./components/Menu";
import Navbar from "./components/Navbar";
import Testimonials from "./components/Testimonials";
import WhatsappButton from "./components/WhatsappButton";
import { restaurant } from "./data";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Menu />
        <Testimonials />
        <Location />
        <section className="final-cta" aria-labelledby="cta-title">
          <div className="container">
            <span className="section-label">¿Listo para comer?</span>
            <h2 id="cta-title">Pide tu torta ahogada o aparta tu visita en segundos.</h2>
            <p>Escríbenos por WhatsApp y confirma menú, horario y disponibilidad del día.</p>
            <a className="btn btn-primary" href={restaurant.whatsappUrl} target="_blank" rel="noreferrer">Reservar por WhatsApp</a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
