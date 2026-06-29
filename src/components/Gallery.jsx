const images = ["/galeria1.jpg", "/galeria2.jpg", "/galeria3.jpg"];

export default function Gallery() {
  return (
    <section className="section gallery-section" id="galeria">
      <div className="container section-heading">
        <span className="section-label">Galería</span>
        <h2>Texturas, salsas y carnitas que abren el apetito.</h2>
      </div>
      <div className="gallery-grid container">
        {images.map((src, index) => <div className="gallery-item" key={src}><img src={src} alt={`Platillo destacado ${index + 1} de El Cucuchi`} loading="lazy" /></div>)}
      </div>
    </section>
  );
}
