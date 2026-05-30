import Navbar from "./Navbar";

function Header() {
  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.32), rgba(0, 0, 0, 0.32)), url(${process.env.PUBLIC_URL}/images/hero.jpg)`
  };

  return (
    <section id="home" className="hero" style={heroStyle}>
      <div className="hero-content">
        <h1>PARTNER WITH KONSTRUCT</h1>
        <p>
          An award-winning construction management firm that delivers high-quality,
          cost-effective projects on schedule.
        </p>
        <a href="#about" className="hero-link">
          SCROLL DOWN
        </a>
      </div>
      <Navbar />
    </section>
  );
}

export default Header;
