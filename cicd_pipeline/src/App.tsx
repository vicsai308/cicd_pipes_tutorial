import './App.css'

type Trip = {
  title: string
  location: string
  nights: number
  price: string
  badge: string
  description: string
}

const featuredTrips: Trip[] = [
  {
    title: 'Sunrise Peaks Trek',
    location: 'Valley of Flowers, Uttarakhand',
    nights: 7,
    price: '₹23,999',
    badge: 'Moderate',
    description: 'A scenic trek through alpine meadows, wildflowers, and crystal lakes.',
  },
  {
    title: 'Heritage Mountain Loop',
    location: 'Spiti Valley, Himachal',
    nights: 9,
    price: '₹28,499',
    badge: 'Challenging',
    description: 'High-altitude villages, remote passes, and dramatic desert landscapes.',
  },
  {
    title: 'River Ridge Adventure',
    location: 'Rishikesh & Rajaji National Park',
    nights: 5,
    price: '₹16,499',
    badge: 'Easy',
    description: 'Riverfront trails, jungle walks, and camping under open skies.',
  },
]

const highlights = [
  { value: '120+', label: 'Guided treks' },
  { value: '15k', label: 'Happy trekkers' },
  { value: '100%', label: 'Local support' },
  { value: '24/7', label: 'On-trip assistance' },
]

const reasons = [
  {
    title: 'Responsible travel',
    description: 'We partner with local guides and communities to deliver authentic experiences.',
  },
  {
    title: 'Tailored itineraries',
    description: 'Every route is designed for comfort, safety, and unforgettable views.',
  },
  {
    title: 'Small group focus',
    description: 'Enjoy personalized support with groups capped at 12 trekkers.',
  },
]

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a href="#hero" className="brand">TrailQuest</a>
        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#hero">Home</a>
          <a href="#trips">Trips</a>
          <a href="#why">Why us</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button button-primary" href="#trips">
          Explore trips
        </a>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-copy">
            <span className="eyebrow">Trekking & adventure tours</span>
            <h1>Discover the next mountain escape tailored for your spirit of adventure.</h1>
            <p>
              TrailQuest brings guided treks across India’s finest landscapes with
              expert support, local culture, and evenings under the stars.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#trips">
                View curated treks
              </a>
              <a className="button button-secondary" href="#contact">
                Talk to a guide
              </a>
            </div>
            <div className="hero-trust">
              <span>Trusted by trekkers worldwide</span>
              <strong>Rated 4.9/5 for safety & service</strong>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="card-label">Most loved</div>
              <div className="card-type">Wild Mountain trek</div>
              <h2>Himalayan sunrise route</h2>
              <p>Explore remote highland passes, crystal lakes, and village hospitality.</p>
              <div className="card-footer">
                <span>7 nights</span>
                <span>₹24,499</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-section" aria-label="Our trek highlights">
          {highlights.map((item) => (
            <div key={item.label} className="stats-card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </section>

        <section className="trips-section" id="trips">
          <div className="section-header">
            <div>
              <p className="section-subtitle">Popular treks</p>
              <h2>Choose your next trail</h2>
            </div>
            <a className="button button-secondary" href="#contact">
              Plan a custom tour
            </a>
          </div>
          <div className="trip-grid">
            {featuredTrips.map((trip) => (
              <article key={trip.title} className="trip-card">
                <div className="trip-badge">{trip.badge}</div>
                <h3>{trip.title}</h3>
                <p className="trip-location">{trip.location}</p>
                <p>{trip.description}</p>
                <div className="trip-meta">
                  <span>{trip.nights} nights</span>
                  <strong>{trip.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="why-section" id="why">
          <div className="section-heading">
            <p className="section-subtitle">Why TrailQuest</p>
            <h2>Adventure made safe, meaningful, and local.</h2>
          </div>
          <div className="reason-grid">
            {reasons.map((item) => (
              <div key={item.title} className="reason-card">
                <div className="reason-icon">✓</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div>
            <p className="section-subtitle">Ready to trek?</p>
            <h2>Start planning your next tour today.</h2>
            <p className="cta-copy">
              Tell us your preferred region, dates, and comfort level, and we’ll
              match you with the perfect itinerary.
            </p>
          </div>
          <a className="button button-primary" href="mailto:hello@trailquest.com">
            Contact our guides
          </a>
        </section>
      </main>

      <footer className="page-footer">
        <div>
          <strong>TrailQuest</strong>
          <p>Crafting trekking experiences with local guides, small groups, and unforgettable scenery.</p>
        </div>
        <div className="footer-links">
          <a href="#hero">Home</a>
          <a href="#trips">Trips</a>
          <a href="#why">Why us</a>
          <a href="mailto:hello@trailquest.com">hello@trailquest.com</a>
        </div>
      </footer>
    </div>
  )
}

export default App
