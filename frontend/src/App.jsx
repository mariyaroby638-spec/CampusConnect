
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

useEffect(() => {
  fetch(`${API_URL}/events`)
      .then(response => response.json())
      .then(data => {
        setEvents(data);
      })
      .catch(error => {
        console.error("Error fetching events:", error);
      });
  }, []);

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">CampusConnect</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#events">Events</a>
          <a href="#about">About</a>
          <a href="#login" className="login-btn">Login</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">WELCOME TO CAMPUSCONNECT</p>

          <h1>
            Discover Events.<br />
            Connect. Participate.
          </h1>

          <p className="hero-description">
            Explore exciting campus events, meet new people
            and make your college experience unforgettable.
          </p>

          <a href="#events" className="explore-btn">
            Explore Events →
          </a>
        </div>
      </section>

      {/* Events Section */}
      <section className="events-section" id="events">
        <p className="section-label">WHAT'S HAPPENING?</p>
        <h2>Upcoming Events</h2>

        <div className="events-container">
          {events.map((event) => (
            <div className="event-card" key={event._id}>
              <div className="event-icon">
                {event.icon}
              </div>

              <span className="category">
                {event.category}
              </span>

              <h3>{event.title}</h3>

              <p>📅 {event.date}</p>
              <p>📍 {event.venue}</p>

              <button className="register-btn">
                Register Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>About CampusConnect</h2>
        <p>
          CampusConnect makes it easier for students to discover,
          participate in and manage college events from one place.
        </p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2027 CampusConnect. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;

