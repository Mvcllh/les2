function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h4>Konstruct</h4>
          <p>
            A leading construction company focused on delivering quality, trust, and
            professional service.
          </p>
        </div>

        <div>
          <h5>LINKS</h5>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
        </div>

        <div>
          <h5>CONTACT</h5>
          <p>1-800-123-456</p>
          <p>info@konstruct.com</p>
          <p>New York, USA</p>
        </div>

        <div>
          <h5>FOLLOW</h5>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>LinkedIn</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Konstruct. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
