import { Link } from 'react-router-dom';
import hero from '../../assets/hero.jpg';
import './home.css';

function Home() {
    return (
        <main className="home-page">
            <section className="hero-section">
                <div className="hero-copy">
                    <p className="hero-subtitle">Welcome to Jerusalem Church</p>
                    <h1 className="hero-title">Faith, community, and hope for every season.</h1>
                    <p className="hero-text">
                        Discover inspiring worship, caring ministry, and a place to belong.
                        We are building a church family rooted in prayer, service, and grace.
                    </p>
                    <div className="hero-actions">
                        <Link to="/about" className="hero-button primary">Learn More</Link>
                        <Link to="/contact" className="hero-button secondary">Get in Touch</Link>
                    </div>
                </div>
                <div className="hero-image-placeholder">
                    <div className="hero-image-frame">
                        <img src={hero} alt="Hero" className="hero-image" />
                    </div>
                </div>
            </section>

            <section className="home-intro">
                <h2>Join us this week</h2>
                <p>
                    Follow the navbar to explore messages, events, and outreach. Your hero image can be added in the
                    <code>src/assets</code> folder and referenced here when ready.
                </p>
            </section>
        </main>
    );
}

export default Home;

