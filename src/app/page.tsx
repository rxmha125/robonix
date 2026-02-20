import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="main-layout">
      <Navbar />
      <Hero />
      <div className="section-divider">
        <span className="divider-label">[ MODELS ]</span>
      </div>
      <section className="features-section" id="about">
        <div className="features-container">
          <div className="glass-panel feature-card">
            <h3>Advanced AI</h3>
            <p>Our algorithms learn and adapt to dynamic environments in real-time.</p>
          </div>
          <div className="glass-panel feature-card">
            <h3>Precision Engineering</h3>
            <p>Hardware designed for micron-level accuracy and unprecedented reliability.</p>
          </div>
          <div className="glass-panel feature-card">
            <h3>Seamless Integration</h3>
            <p>Plug-and-play architecture that scales with your business needs.</p>
          </div>
        </div>
      </section>
      <footer className="footer glass-panel">
        <p>© {new Date().getFullYear()} RoboNix. All rights reserved.</p>
      </footer>
    </main>
  );
}
