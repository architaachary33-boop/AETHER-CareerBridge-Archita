import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Home() {
  return (
    <>
      <Navbar />

      <main className="home">
        <section className="hero-section">
          <h1>Build Your Future with CareerBridge</h1>

          <p>
            Discover internships, jobs and career opportunities.
            Connect your skills with your dream career.
          </p>

          <a href="/opportunities" className="hero-btn">
            Browse Opportunities
          </a>
        </section>

        <section className="features">
          <h2>What We Offer</h2>

          <div className="feature-card">
            <h3>Find Opportunities</h3>
            <p>Explore internships and job openings.</p>
          </div>

          <div className="feature-card">
            <h3>Build Your Profile</h3>
            <p>Showcase your skills and education.</p>
          </div>

          <div className="feature-card">
            <h3>Track Applications</h3>
            <p>Keep track of your job applications.</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;