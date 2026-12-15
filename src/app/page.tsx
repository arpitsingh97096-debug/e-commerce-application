const highlights = [
  { number: "01", title: "Browse", description: "Explore a focused catalog of useful, well-made products." },
  { number: "02", title: "Choose", description: "Review clear prices and product details before ordering." },
  { number: "03", title: "Checkout", description: "A simple, secure checkout flow is the next step to build." },
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Commerce home">commerce<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">Our approach</a>
          <a className="nav-cta" href="#catalog">Explore the shop <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero" id="catalog">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> A considered place to shop</p>
          <h1>Good things.<br /><em>Made simple.</em></h1>
          <p className="hero-description">
            A calm, straightforward storefront for products worth keeping.
            The catalog and checkout are taking shape.
          </p>
          <a className="primary-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-art" role="img" aria-label="Abstract shapes in warm colors">
          <div className="art-sun" />
          <div className="art-arch" />
          <div className="art-orbit" />
          <span className="art-caption">OBJECTS FOR EVERYDAY</span>
          <span className="art-index">No. 001 — 003</span>
        </div>
      </section>

      <section className="approach" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">The foundation</p>
          <h2>Shopping should<br />feel <em>effortless.</em></h2>
        </div>
        <div className="steps">
          {highlights.map((item) => (
            <article className="step" key={item.number}>
              <span className="step-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="/">commerce<span>.</span></a>
        <p>Thoughtfully built, one step at a time.</p>
      </footer>
    </main>
  );
}
