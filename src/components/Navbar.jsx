function Navbar() {
  return (
    <header className="navbar-wrap">
      <div className="container navbar">
        <a className="brand" href="#home">
          <img src="/images/logo.png" alt="Logo" className="brand-logo" />
        </a>

        <nav className="nav">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#services">SERVICES</a>
          <a href="#work">WORK</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
