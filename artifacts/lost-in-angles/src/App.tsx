import { useEffect, useState, useCallback } from "react";
import { initPortfolio } from "./portfolio";
import { builtInPhotos, BuiltInPhoto } from "./builtInPhotos";

// Hero uses the most dramatic / cinematic built-in shots
const heroSlides = [
  builtInPhotos.find((p) => p.id === "bi-03")!.src, // Crimson Horizon
  builtInPhotos.find((p) => p.id === "bi-02")!.src, // Court at Twilight
  builtInPhotos.find((p) => p.id === "bi-17")!.src, // Solitary Stand
  builtInPhotos.find((p) => p.id === "bi-05")!.src, // Twilight Trees
  builtInPhotos.find((p) => p.id === "bi-12")!.src, // Lantern Night
  builtInPhotos.find((p) => p.id === "bi-04")!.src, // Dusk Silhouette
];

const CATEGORIES = [
  { value: "street",    label: "Street Photography" },
  { value: "nature",   label: "Nature Photography" },
  { value: "portrait", label: "Portrait Photography" },
  { value: "travel",   label: "Travel" },
  { value: "bw",       label: "Black & White" },
  { value: "cinematic",label: "Cinematic" },
];

const categoryLabel = (cat: string) =>
  CATEGORIES.find((c) => c.value === cat)?.label ?? cat;

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <a data-scroll-to={to}>{children}</a>;
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useCallback((): BuiltInPhoto[] => {
    if (activeFilter === "all") return builtInPhotos;
    return builtInPhotos.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  // Categories that actually have photos
  const activeCategories = CATEGORIES.filter((c) =>
    builtInPhotos.some((p) => p.category === c.value)
  );

  useEffect(() => { initPortfolio(); }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const fp = filteredPhotos();
    const handler = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape")      setLightboxIndex(null);
      if (e.key === "ArrowRight")  setLightboxIndex((i) => (i! + 1) % fp.length);
      if (e.key === "ArrowLeft")   setLightboxIndex((i) => (i! - 1 + fp.length) % fp.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIndex, activeFilter]);

  // Scroll lock when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  const fp = filteredPhotos();

  return (
    <>
      {/* ── Loading Screen ── */}
      <div id="loader" className="loader-screen">
        <div className="loader-logo">Lost In Angles</div>
        <div className="loader-bar" />
      </div>

      {/* ── Lightbox (view-only) ── */}
      {lightboxIndex !== null && fp.length > 0 && (
        <div className="lightbox open" onClick={() => setLightboxIndex(null)}>
          <button className="lightbox-close" onClick={() => setLightboxIndex(null)}>✕</button>
          <button
            className="lightbox-nav lightbox-prev"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + fp.length) % fp.length); }}
          >‹</button>
          <img
            className="lightbox-img"
            src={fp[lightboxIndex].src}
            alt={fp[lightboxIndex].title}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox-nav lightbox-next"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % fp.length); }}
          >›</button>
          <div className="lightbox-caption">
            <strong style={{ color: "var(--gold)" }}>{fp[lightboxIndex].title}</strong>
            {fp[lightboxIndex].title && " · "}
            {categoryLabel(fp[lightboxIndex].category)}
          </div>
        </div>
      )}

      {/* ── Mobile Menu ── */}
      <div id="mobileOverlay" className="mobile-overlay"></div>
      <nav id="mobileMenu" className="mobile-menu">
        <NavLink to="hero">Home</NavLink>
        <NavLink to="about">About</NavLink>
        <NavLink to="gallery">Gallery</NavLink>
        <NavLink to="services">Services</NavLink>
        <NavLink to="contact">Contact</NavLink>
      </nav>

      {/* ── Navbar ── */}
      <header id="navbar" className="navbar">
        <div className="container">
          <div className="navbar-inner">
            <a className="nav-logo" data-scroll-to="hero">Lost<span> In </span>Angles</a>
            <ul className="nav-links">
              <li><NavLink to="about">About</NavLink></li>
              <li><NavLink to="gallery">Gallery</NavLink></li>
              <li><NavLink to="services">Services</NavLink></li>
              <li><NavLink to="contact">Contact</NavLink></li>
            </ul>
            <button className="nav-cta" data-scroll-to="contact">Book Now</button>
            <button id="hamburger" className="hamburger" aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section id="hero" className="hero">
        <div className="hero-slideshow">
          {heroSlides.map((src, i) => (
            <div key={i} className="hero-slide" style={{ backgroundImage: `url(${src})` }} />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">Photography &amp; Videography</p>
          <h1 className="hero-title">Lost <span className="gold">In</span> Angles</h1>
          <p className="hero-subtitle">Street · Nature · Cinematic Photography</p>
          <div className="hero-actions">
            <a className="btn-primary" data-scroll-to="gallery">View Portfolio</a>
            <a className="btn-outline" data-scroll-to="contact">Contact Me</a>
          </div>
        </div>
        {heroSlides.length > 1 && (
          <div className="hero-slide-dots">
            {heroSlides.map((_, i) => <div key={i} className="slide-dot" data-index={i} />)}
          </div>
        )}
        <div className="hero-scroll-hint" data-scroll-to="gallery">
          <div className="scroll-line" />
          <span className="scroll-text">Scroll</span>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrap reveal-left">
              <div className="about-frame" />
              <div style={{ position: "relative", zIndex: 1 }}>
                <img
                  src={builtInPhotos.find((p) => p.id === "bi-18")!.src}
                  alt="Hifzu Rehman"
                  style={{ width: "100%", display: "block", objectFit: "cover", aspectRatio: "3/4" }}
                />
              </div>
              <div className="about-gold-bar" />
            </div>
            <div className="about-content">
              <p className="section-tag reveal">About Me</p>
              <h2 className="section-title reveal reveal-delay-1">About<br /><span className="gold">Hifzu Rehman</span></h2>
              <div className="section-divider reveal reveal-delay-2" />
              <p className="about-text reveal reveal-delay-2">
                I am a passionate photographer and videographer capturing emotions, stories, and moments through street, nature, and portrait photography. Through <em style={{ color: "var(--gold)" }}>Lost In Angles</em>, I aim to transform everyday scenes into cinematic visual experiences.
              </p>
              <p className="about-text reveal reveal-delay-3" style={{ marginTop: "16px" }}>
                Every frame I capture is a conversation between light, shadow, and the human spirit. My lens seeks the extraordinary in the ordinary — finding poetry in the geometry of cities, the stillness of nature, and the honesty of a human face.
              </p>
              <div className="about-stats reveal reveal-delay-4">
                <div className="stat-item">
                  <div className="stat-number">5+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">300+</div>
                  <div className="stat-label">Projects Done</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{builtInPhotos.length}</div>
                  <div className="stat-label">Photos in Portfolio</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="gallery">
        <div className="container">
          <div className="gallery-header">
            <p className="section-tag reveal">Portfolio</p>
            <h2 className="section-title reveal reveal-delay-1">Photography <span className="gold">Gallery</span></h2>
            <div className="section-divider reveal reveal-delay-2" style={{ margin: "20px auto 0" }} />
          </div>

          <div className="gallery-toolbar reveal">
            <div className="gallery-filters">
              <button
                className={`filter-btn${activeFilter === "all" ? " active" : ""}`}
                onClick={() => setActiveFilter("all")}
              >All Work</button>
              {activeCategories.map((c) => (
                <button
                  key={c.value}
                  className={`filter-btn${activeFilter === c.value ? " active" : ""}`}
                  onClick={() => setActiveFilter(c.value)}
                >
                  {c.label.replace(" Photography", "")}
                </button>
              ))}
            </div>
          </div>

          {fp.length === 0 ? (
            <div className="empty-gallery reveal">
              <div className="empty-gallery-icon">🔍</div>
              <h3 className="empty-gallery-title">No Photos in This Category</h3>
              <button className="btn-outline" onClick={() => setActiveFilter("all")}>Show All</button>
            </div>
          ) : (
            <div className="gallery-masonry">
              {fp.map((photo, i) => (
                <div key={photo.id} className="gallery-item reveal" onClick={() => setLightboxIndex(i)}>
                  <img src={photo.src} alt={photo.title} loading="lazy" />
                  <div className="gallery-item-overlay">
                    <p className="gallery-item-category">{categoryLabel(photo.category)}</p>
                    <p className="gallery-item-title">{photo.title}</p>
                  </div>
                  <span className="gallery-zoom-icon">⊕</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="services">
        <div className="container">
          <div className="services-header">
            <p className="section-tag reveal">What I Offer</p>
            <h2 className="section-title reveal reveal-delay-1">My <span className="gold">Services</span></h2>
            <div className="section-divider reveal reveal-delay-2" style={{ margin: "20px auto 0" }} />
          </div>
          <div className="services-grid">
            {[
              { icon: "📷", name: "Photography",           desc: "From sweeping landscapes to intimate street scenes — every frame tells a story that lasts forever." },
              { icon: "🎬", name: "Videography",           desc: "Cinematic video productions that capture the full emotional arc of every moment, story, and event." },
              { icon: "🎭", name: "Portrait Shoots",       desc: "Personalized portrait sessions that reveal character, depth, and authentic emotion through the lens." },
              { icon: "🌆", name: "Street Photography",    desc: "Raw, honest photography that documents the beauty hidden in everyday urban life and human connection." },
              { icon: "📱", name: "Social Media Content",  desc: "Premium visual content crafted for brand identity and maximum impact across all social platforms." },
              { icon: "🎉", name: "Event Coverage",        desc: "Complete event documentation with a cinematic eye — weddings, launches, milestones, and beyond." },
            ].map((s, i) => (
              <div key={s.name} className={`service-card reveal reveal-delay-${(i % 3) + 1}`}>
                <span className="service-number">0{i + 1}</span>
                <span className="service-icon">{s.icon}</span>
                <h3 className="service-name">{s.name}</h3>
                <p className="service-desc">{s.desc}</p>
                <div className="service-line" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <div className="testimonials-header">
            <p className="section-tag reveal">Client Stories</p>
            <h2 className="section-title reveal reveal-delay-1">What They <span className="gold">Say</span></h2>
            <div className="section-divider reveal reveal-delay-2" style={{ margin: "20px auto 0" }} />
          </div>
          <div className="testimonials-track-wrap reveal">
            <div id="testimonialTrack" className="testimonials-track">
              {[
                { text: "Hifzu has an extraordinary eye for detail. The portraits he captured for our brand campaign were breathtaking — each frame told a story we hadn't even imagined. Truly exceptional work.", name: "Ayesha Khan",   role: "Creative Director", initials: "AK" },
                { text: "Working with Lost In Angles was a transformative experience. The street photography series he delivered for our magazine was raw, powerful, and unlike anything we had seen before.",  name: "Bilal Mahmood", role: "Magazine Editor",    initials: "BM" },
                { text: "Hifzu captured our wedding in the most cinematic way possible. Every photo feels like a still from a film. We relive those moments every time we look at the album.",                 name: "Sara & Ahmed",  role: "Wedding Clients",   initials: "SA" },
                { text: "The nature documentary footage Hifzu produced for our NGO was stunning. His patience and technical mastery resulted in shots that moved our audience to action.",                     name: "Dr. Raza Ali",  role: "NGO Director",      initials: "RA" },
              ].map((t, i) => (
                <div key={i} className="testimonial-card">
                  <div className="testimonial-quote-mark">"</div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar-initials">{t.initials}</div>
                    <div className="testimonial-info">
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="testimonials-controls reveal">
            <button id="testPrev" className="test-btn">‹</button>
            <div className="test-dots">{[0,1,2,3].map((i) => <div key={i} className="test-dot" data-index={i} />)}</div>
            <button id="testNext" className="test-btn">›</button>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <p className="section-tag reveal">Get In Touch</p>
              <h2 className="section-title reveal reveal-delay-1">Let's Create <span className="gold">Together</span></h2>
              <div className="section-divider reveal reveal-delay-2" />
              <p className="contact-intro reveal reveal-delay-2">
                Ready to transform your story into a visual masterpiece? Whether it's a portrait session, an event, or a full cinematic production — I'd love to hear from you.
              </p>
              <div className="contact-socials reveal reveal-delay-3">
                <a className="social-btn" href="https://instagram.com/lostinangles" target="_blank" rel="noopener noreferrer">
                  <div className="social-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                    </svg>
                  </div>
                  <span>@lostinangles</span>
                </a>
                <a className="social-btn" href="mailto:hifzu@lostinangles.com">
                  <div className="social-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <span>hifzu@lostinangles.com</span>
                </a>
                <a className="social-btn" href="tel:+923001234567">
                  <div className="social-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <span>Call Me</span>
                </a>
              </div>
            </div>
            <div className="contact-form reveal reveal-right">
              <form id="contactForm">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input id="name" className="form-input" type="text" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input id="email" className="form-input" type="email" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Your Message</label>
                  <textarea id="message" className="form-textarea" placeholder="Tell me about your project..." required />
                </div>
                <button type="submit" className="form-submit">Send Message</button>
                <div id="formSuccess" className="form-success">✓ Message sent! I'll get back to you soon.</div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-logo">Lost<span> In </span>Angles</div>
            <nav className="footer-nav">
              <a data-scroll-to="about">About</a>
              <a data-scroll-to="gallery">Gallery</a>
              <a data-scroll-to="services">Services</a>
              <a data-scroll-to="contact">Contact</a>
            </nav>
            <div className="footer-social">
              <a className="footer-social-icon" href="https://instagram.com/lostinangles" target="_blank" rel="noopener noreferrer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a className="footer-social-icon" href="mailto:hifzu@lostinangles.com">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">© 2026 <span>Lost In Angles</span>. All Rights Reserved.</p>
            <p className="footer-tagline">"Every angle tells a story."</p>
          </div>
        </div>
      </footer>
    </>
  );
}
