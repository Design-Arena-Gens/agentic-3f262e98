'use client';

import './globals.css';

export default function Home() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">📞</div>
            <span>RD Calling</span>
          </div>
          <nav>
            <ul className="nav-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#stats">Stats</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#cta">Contact</a></li>
            </ul>
          </nav>
          <button className="cta-button">Get Started</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Connect Instantly with RD Calling</h1>
          <p>
            Crystal clear voice and HD video calls to anyone, anywhere in the world. 
            Experience seamless communication with enterprise-grade security.
          </p>
          <div className="hero-buttons">
            <button className="cta-button primary">Start Free Trial</button>
            <button className="secondary">Watch Demo</button>
          </div>
          
          {/* Animated Phone */}
          <div className="phone-animation">
            <div className="phone">
              <div className="phone-screen">
                <div className="caller-avatar">👤</div>
                <div className="caller-name">John Smith</div>
                <div className="caller-status">Incoming Call...</div>
                <div className="call-actions">
                  <button className="call-btn decline">✕</button>
                  <button className="call-btn accept">✓</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <h2 className="section-title">Powerful Features</h2>
          <p className="section-subtitle">
            Everything you need for professional communication in one platform
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎥</div>
              <h3>HD Video Calls</h3>
              <p>
                Crystal clear 4K video quality with adaptive bitrate streaming 
                that adjusts to your network conditions automatically.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>End-to-End Encryption</h3>
              <p>
                Military-grade encryption ensures your conversations stay 
                private. Your data is protected at every step.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Global Reach</h3>
              <p>
                Connect with anyone worldwide with our distributed server 
                network across 50+ countries for minimal latency.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Group Calls</h3>
              <p>
                Host meetings with up to 100 participants with screen sharing, 
                virtual backgrounds, and recording capabilities.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Cross-Platform</h3>
              <p>
                Seamlessly switch between mobile, desktop, and web. 
                Your conversations sync instantly across all devices.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Assistant</h3>
              <p>
                Real-time transcription, translation, and smart meeting 
                summaries powered by advanced AI technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats" id="stats">
        <div className="stats-grid">
          <div className="stat-item">
            <h2>50M+</h2>
            <p>Active Users</p>
          </div>
          <div className="stat-item">
            <h2>99.9%</h2>
            <p>Uptime</p>
          </div>
          <div className="stat-item">
            <h2>180+</h2>
            <p>Countries</p>
          </div>
          <div className="stat-item">
            <h2>10B+</h2>
            <p>Calls Made</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" id="testimonials">
        <div className="container">
          <h2 className="section-title">What People Say</h2>
          <p className="section-subtitle">
            Join millions of satisfied users who trust RD Calling
          </p>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p className="quote">
                "RD Calling has transformed how our team communicates. 
                The call quality is unmatched and the interface is intuitive."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">👩</div>
                <div className="author-info">
                  <h4>Sarah Chen</h4>
                  <p>CEO, TechStart Inc.</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="quote">
                "We switched from our previous provider and haven't looked back. 
                The reliability and features are exceptional for the price."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">👨</div>
                <div className="author-info">
                  <h4>Michael Rodriguez</h4>
                  <p>IT Director, GlobalCorp</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="quote">
                "The AI transcription feature saves us hours every week. 
                It's become an essential tool for our remote team."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">👩‍💼</div>
                <div className="author-info">
                  <h4>Emily Watson</h4>
                  <p>Product Manager, InnovateLabs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="cta">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>
            Join millions of users and experience the future of communication today.
            No credit card required.
          </p>
          <button className="cta-button primary">Start Your Free Trial</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>📞 RD Calling</h3>
            <p>
              Connecting the world through crystal clear communication. 
              Built for businesses and individuals alike.
            </p>
          </div>
          <div className="footer-links">
            <h4>Product</h4>
            <ul>
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Enterprise</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Developers</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 RD Calling. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
