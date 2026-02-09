function About() {
  return (
    <div className="about-page">
      <header className="hero">
        <h1 className="hero-title">About World Time</h1>
        <p className="hero-subtitle">Professional time zone application</p>
      </header>

      <main className="about-content">
        <div className="features-section">
          <h2>Features</h2>
          <ul className="feature-list">
            <li>Real-time local time for 10+ major cities</li>
            <li>IANA timezone precision (JavaScript Intl API)</li>
            <li>Auto-refresh every 60 seconds</li>
            <li>Day/Night indicators</li>
            <li>Manual refresh capability</li>
            <li>Dark/Light mode toggle</li>
            <li>Fully responsive design</li>
            <li>City landmark images from Wikimedia Commons</li>
          </ul>
        </div>

        <div className="tech-section">
          <h2>Tech Stack</h2>
          <ul className="tech-list">
            <li>React 19 + TypeScript 5.9</li>
            <li>React Router v7</li>
            <li>Vite 7.x (Build tool)</li>
            <li>JavaScript Intl API (Native timezone support)</li>
            <li>Custom glassmorphism design</li>
            <li>CSS Grid + Flexbox (NO frameworks)</li>
            <li>Wikimedia Commons (Image source)</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default About;
