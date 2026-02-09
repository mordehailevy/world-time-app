import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CITIES, type City } from '../data/cities';

function CityDetails() {
  const { cityId } = useParams<{ cityId: string }>();
  const navigate = useNavigate();
  const [city, setCity] = useState<City | null>(null);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const updateTime = () => {
    if (!city) return;

    const now = new Date();
    const localTime = now.toLocaleString('en-US', { 
      timeZone: city.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    
    const localDate = now.toLocaleDateString('en-US', { 
      timeZone: city.timezone,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    setCurrentTime(localTime);
    setCurrentDate(localDate);
    setIsLoading(false);
  };

  useEffect(() => {
    const matchedCity = CITIES.find(c => c.id === cityId);
    if (matchedCity) {
      setCity(matchedCity);
    } else {
      navigate('/');
    }
  }, [cityId, navigate]);

  useEffect(() => {
    if (city) {
      updateTime();
      const interval = setInterval(updateTime, 60000);
      return () => clearInterval(interval);
    }
  }, [city]);

  const handleRefresh = () => updateTime();
  const handleBack = () => navigate('/');

  const getDayNightIcon = () => {
    if (!city) return '☀️';
    const now = new Date();
    const cityHour = parseInt(now.toLocaleString('en-US', { 
      timeZone: city.timezone,
      hour: '2-digit',
      hour12: false
    }));
    return cityHour >= 6 && cityHour < 20 ? '☀️' : '🌙';
  };

  if (!city) {
    return (
      <div className="loading-page">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="city-details-page">
      <button onClick={handleBack} className="btn-back-fixed">
        ← Back
      </button>

      <main className="city-details-main">
        <header className="city-header">
          <div className="day-night-icon">
            {getDayNightIcon()}
          </div>
          <h1 className="city-title">{city.name}</h1>
          <p className="city-timezone">{city.timezone}</p>
        </header>

        <section className="time-section">
          {isLoading ? (
            <div className="loading-spinner">⏳</div>
          ) : (
            <div className="time-card">
              <div className="time-display">
                <div className="time-primary">{currentTime}</div>
                <div className="time-secondary">{currentDate}</div>
              </div>
              
              <div className="time-actions">
                <button onClick={handleRefresh} className="btn btn-refresh">
                  🔄 Refresh
                </button>
                <span className="last-update">
                  Updated {new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default CityDetails;
