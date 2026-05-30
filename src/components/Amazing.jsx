function Amazing() {
  const amazingStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url(${process.env.PUBLIC_URL}/images/city.jpg)`
  };

  return (
    <section id="work" className="amazing" style={amazingStyle}>
      <div className="container amazing-content">
        <h2>Want to build something amazing?</h2>
        <a href="#contact" className="btn">
          GET IN TOUCH
        </a>
      </div>
    </section>
  );
}

export default Amazing;
