export default function Home() {
  return (
    <main>

      <section className="hero">
        <h1>Modern Landing Page</h1>
        <p>Built using React and Next.js</p>
        <button>Get Started</button>
      </section>

      <section className="features">
        <div className="card">
          <h3>Fast</h3>
          <p>Optimized performance</p>
        </div>
        <div className="card">
          <h3>Responsive</h3>
          <p>Mobile friendly design</p>
        </div>
        <div className="card">
          <h3>Scalable</h3>
          <p>Built with React architecture</p>
        </div>
      </section>

      <section className="about">
        <h2>About</h2>
        <p>
          This landing page is created as part of an assignment using
          React.js and Next.js and deployed on a free hosting platform.
        </p>
      </section>

      <section className="cta">
        <h2>Start Now</h2>
        <button>Contact Us</button>
      </section>

    </main>
  );
}
