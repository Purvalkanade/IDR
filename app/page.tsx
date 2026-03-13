'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>
            <img src="/idr-logo-icon.jpg" alt="IDR Logo" />
            <span className={styles.logoText}>IDR</span>
          </div>
          <ul className={styles.navMenu}>
            <li><button onClick={() => scrollToSection('hero')} className={styles.navLink}>Home</button></li>
            <li><button onClick={() => scrollToSection('about')} className={styles.navLink}>About</button></li>
            <li><button onClick={() => scrollToSection('services')} className={styles.navLink}>Services</button></li>
            <li><button onClick={() => scrollToSection('community')} className={styles.navLink}>Community</button></li>
            <li><button onClick={() => scrollToSection('contact')} className={styles.navLink}>Contact</button></li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className={styles.main}>
        
        {/* Hero Section */}
        <section id="hero" className={styles.hero}>
          <div className={styles.heroContainer}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>Advancing the Future of Digital Risk</h1>
              <p className={styles.heroSubtitle}>
                Institute of Digital Risk trains and deploys the next generation of digital risk practitioners, combining academic collaboration with real-world deployment in regulated, high-consequence environments.
              </p>
              <div className={styles.heroCTA}>
                <button className={styles.ctaButton} onClick={() => scrollToSection('services')}>Explore Programs</button>
                <button className={styles.ctaButtonSecondary} onClick={() => scrollToSection('contact')}>Hire Talent</button>
              </div>
            </div>
            <div className={styles.heroImage}>
              <img src="/idr-logo-full.jpg" alt="IDR" />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className={styles.about}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>About IDR</h2>
            <div className={styles.aboutContent}>
              <p className={styles.aboutText}>
                The Institute of Digital Risk is an industry-led training and deployment institute dedicated to preparing practitioners for the most challenging digital, cyber, and technology risk roles in regulated, high-consequence environments such as financial services and critical infrastructure.
              </p>
              <p className={styles.aboutText}>
                We bridge academic insight through partnerships with leading UK universities and real-world deployment experience. Our unique model emphasizes hands-on learning, mentorship, and direct engagement with industry practitioners. We equip professionals with the knowledge, skills, and resilience needed to manage emerging risks in AI, digital transformation, and complex technological change.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className={styles.services}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Our Service Model</h2>
            <p className={styles.sectionSubtitle}>
              We operate through an integrated model of training, innovation, and real-world deployment
            </p>

            <div className={styles.serviceGrid}>
              {/* Academy Card */}
              <div className={styles.serviceCard}>
                <div className={styles.cardIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C6.5 6.253 2 10.753 2 16.253s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10z" />
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Academy</h3>
                <p className={styles.cardDescription}>
                  Intensive bootcamps and training programs for students and professionals seeking to master digital and AI risk management in practical, applied settings.
                </p>
              </div>

              {/* Innovation & Incubation Card */}
              <div className={styles.serviceCard}>
                <div className={styles.cardIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Innovation & Incubation</h3>
                <p className={styles.cardDescription}>
                  Developing cutting-edge intellectual property, risk models, and governance frameworks to address emerging AI and technology challenges.
                </p>
              </div>

              {/* Advisory Services Card */}
              <div className={styles.serviceCard}>
                <div className={styles.cardIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Advisory Services</h3>
                <p className={styles.cardDescription}>
                  Strategic consulting to help organizations implement frameworks like NIST, ISO 27001, and NIS2 Directive within regulated environments.
                </p>
              </div>
            </div>

            {/* Pipeline Section */}
            <div className={styles.pipelineSection}>
              <h3 className={styles.pipelineTitle}>Our Integrated Pipeline</h3>
              <div className={styles.pipeline}>
                <div className={styles.pipelineStep}>
                  <div className={styles.stepNumber}>1</div>
                  <h4>Train</h4>
                  <p>Intensive bootcamps & academic collaboration</p>
                </div>
                <div className={styles.pipelineArrow}>→</div>
                <div className={styles.pipelineStep}>
                  <div className={styles.stepNumber}>2</div>
                  <h4>Hire</h4>
                  <p>Direct placement with industry partners</p>
                </div>
                <div className={styles.pipelineArrow}>→</div>
                <div className={styles.pipelineStep}>
                  <div className={styles.stepNumber}>3</div>
                  <h4>Innovate</h4>
                  <p>Develop new models & frameworks</p>
                </div>
                <div className={styles.pipelineArrow}>→</div>
                <div className={styles.pipelineStep}>
                  <div className={styles.stepNumber}>4</div>
                  <h4>Deploy</h4>
                  <p>Real-world implementation & support</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community Section */}
        <section id="community" className={styles.community}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Who We Serve</h2>
            <p className={styles.sectionSubtitle}>
              Building a community of digital risk practitioners
            </p>
            
            <div className={styles.communityGrid}>
              <div className={styles.communityCard}>
                <h3>Students</h3>
                <p>Early-career professionals seeking specialized training in digital and AI risk management with hands-on, industry-led mentorship.</p>
              </div>
              <div className={styles.communityCard}>
                <h3>Professionals</h3>
                <p>Mid-career practitioners looking to advance expertise in cyber risk, technology governance, and emerging risk domains.</p>
              </div>
              <div className={styles.communityCard}>
                <h3>Organizations</h3>
                <p>Financial services firms and critical infrastructure operators seeking to strengthen risk posture through expert advisory and talent deployment.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={styles.contact}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Get in Touch</h2>
            <p className={styles.sectionSubtitle}>
              Ready to explore opportunities with IDR? Register your interest below.
            </p>

            <div className={styles.contactWrapper}>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your interest in IDR..."
                  />
                </div>

                <button type="submit" className={styles.submitButton}>
                  Register Interest
                </button>

                {formSubmitted && (
                  <div className={styles.successMessage}>
                    Thank you! We'll be in touch soon.
                  </div>
                )}
              </form>

              <div className={styles.contactInfo}>
                <h3>Contact Information</h3>
                <p>
                  <strong>Email:</strong><br />
                  <a href="mailto:info@idr.institute">info@idr.institute</a>
                </p>
                <p>
                  <strong>Partnership Inquiries:</strong><br />
                  <a href="mailto:partnerships@idr.institute">partnerships@idr.institute</a>
                </p>
                <p>
                  <strong>Follow Us</strong><br />
                  Join our community of digital risk professionals and stay updated on the latest in AI governance and digital risk management.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <h4>Institute of Digital Risk</h4>
              <p>Training and deploying the next generation of digital risk practitioners.</p>
            </div>
            <div className={styles.footerSection}>
              <h4>Quick Links</h4>
              <ul>
                <li><button onClick={() => scrollToSection('about')} className={styles.footerLink}>About</button></li>
                <li><button onClick={() => scrollToSection('services')} className={styles.footerLink}>Services</button></li>
                <li><button onClick={() => scrollToSection('community')} className={styles.footerLink}>Community</button></li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h4>Resources</h4>
              <ul>
                <li><a href="#" className={styles.footerLink}>Documentation</a></li>
                <li><a href="#" className={styles.footerLink}>Blog</a></li>
                <li><a href="#" className={styles.footerLink}>Research</a></li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2026 Institute of Digital Risk. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
