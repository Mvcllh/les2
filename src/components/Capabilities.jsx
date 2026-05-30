function Capabilities() {
  const cards = [
    {
      icon: "/images/icon1.png",
      title: "PROJECT AND CONSTRUCTION MANAGEMENT",
      text:
        "Our project team ensures every phase is coordinated precisely, from planning through delivery.",
    },
    {
      icon: "/images/icon2.png",
      title: "STRUCTURE & ARCHITECTURE",
      text:
        "We design and build modern structures with a strong focus on reliability, efficiency, and detail.",
    },
    {
      icon: "/images/icon3.png",
      title: "TECHNOLOGY & ENGINEERING",
      text:
        "Using advanced tools and engineering methods, we bring ambitious ideas to life.",
    },
  ];

  return (
    <section id="services" className="section capabilities">
      <div className="container">
        <div className="cap-head">
          <div>
            <h2>OUR CAPABILITIES</h2>
            <span className="line" />
          </div>

          <div className="cap-right">
            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy
              nibh euismod tincidunt ut laoreet dolore magna aliquam erat.
            </p>
            <a href="#contact" className="btn">
              ALL SERVICES
            </a>
          </div>
        </div>

        <div className="cap-grid">
          {cards.map((card) => (
            <article className="cap-card" key={card.title}>
              <img src={card.icon} alt="" className="cap-icon" />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Capabilities;
