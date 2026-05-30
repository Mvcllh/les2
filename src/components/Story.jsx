function Story() {
  return (
    <section className="story section" id="about">

      <div className="container">

        <h2 className="story-title">
          OUR STORY
        </h2>

        <span className="line"></span>

        <div className="story-content">

          <div className="story-left">

            <h3>
              Founded in 2011 by John Mathew Smith,
              <span> Konstruct </span>
              has become the number one construction
              management firm
            </h3>

            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
              sed diam nonummy nibh euismod tincidunt ut laoreet dolore
              magna aliquam erat. Lorem ipsum dolor sit amet,
              consectetuer adipiscing elit.
            </p>

          </div>

          <div className="story-right">

            <div className="story-card">
              <img src="/images/story1.jpg" alt="" />
              <h4>WE PLAN</h4>
            </div>

            <div className="story-card">
              <img src="/images/story2.jpg" alt="" />
              <h4>WE MANAGE</h4>
            </div>

            <div className="story-card">
              <img src="/images/story3.jpg" alt="" />
              <h4>WE BUILD</h4>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Story;