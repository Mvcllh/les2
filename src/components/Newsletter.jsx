function Newsletter() {
  return (
    <section className="newsletter">
      <div className="container newsletter-inner">
        <h3>Newsletter Signup</h3>

        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email address" />
          <button type="submit">SIGN UP</button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
