import { Link } from 'react-router-dom';
import { CITIES } from '../data/cities';
import { useEffect, useState } from 'react';

function Home() {
  const [bgById, setBgById] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const c of CITIES) map[c.id] = c.image;
    return map;
  });

  const [timeById, setTimeById] = useState<Record<string, string>>({});

  useEffect(() => {
    CITIES.forEach((c) => {
      if (!c.remoteImage) return;
      const img = new Image();
      img.onload = () => {
        setBgById((prev) => ({ ...prev, [c.id]: c.remoteImage! }));
      };
      img.onerror = () => {};
      img.src = c.remoteImage;
    });
  }, []);

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const times: Record<string, string> = {};
      
      CITIES.forEach((city) => {
        const localTime = now.toLocaleString('en-US', { 
          timeZone: city.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
        times[city.id] = localTime;
      });
      
      setTimeById(times);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      <header className="hero">
        <h1 className="hero-title">🌍 World Time</h1>
        <p className="hero-subtitle">
          Discover local time in the world's most beautiful cities
        </p>
      </header>

      <section className="cities-grid">
        {CITIES.map((city) => (
          <Link
            key={city.id}
            to={`/city/${city.id}`}
            className="city-card"
            title={`View time in ${city.name}`}
            style={{
              backgroundImage: `url(${bgById[city.id] || city.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="city-overlay" />
            
            <div className="city-content">
              <div className="city-header">
                <span className="city-icon">🏙️</span>
                <h2 className="city-name">{city.name}</h2>
              </div>
              <p className="city-time">{timeById[city.id] || '...'}</p>
              <p className="city-timezone">{city.timezone}</p>
              <span className="city-arrow">→</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default Home;
