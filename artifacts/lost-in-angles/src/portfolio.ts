export function initPortfolio() {
  // ── Loader ────────────────────────────────────────────────
  const loader = document.getElementById("loader") as HTMLElement | null;
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 1800);
  }

  // ── Navbar scroll behaviour ───────────────────────────────
  const navbar = document.getElementById("navbar") as HTMLElement | null;
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ── Smooth scroll for data-scroll-to links ────────────────
  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const el = target.closest("[data-scroll-to]") as HTMLElement | null;
    if (!el) return;
    e.preventDefault();
    const id = el.dataset.scrollTo;
    if (!id) return;
    const section = document.getElementById(id);
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });

  // ── Mobile menu ───────────────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const closeMobile = () => {
    hamburger?.classList.remove("open");
    mobileMenu?.classList.remove("open");
    mobileOverlay?.classList.remove("open");
  };
  hamburger?.addEventListener("click", () => {
    const isOpen = hamburger.classList.contains("open");
    if (isOpen) { closeMobile(); } else {
      hamburger.classList.add("open");
      mobileMenu?.classList.add("open");
      mobileOverlay?.classList.add("open");
    }
  });
  mobileOverlay?.addEventListener("click", closeMobile);

  // ── Hero slideshow ────────────────────────────────────────
  // Re-initialises every time initPortfolio is called (React re-mount)
  let slideshowTimer: ReturnType<typeof setInterval> | null = null;

  function initSlideshow() {
    const slides = document.querySelectorAll<HTMLElement>(".hero-slide");
    const dots = document.querySelectorAll<HTMLElement>(".slide-dot");
    if (!slides.length) return;
    let current = 0;

    const setSlide = (index: number) => {
      slides[current]?.classList.remove("active");
      dots[current]?.classList.remove("active");
      current = (index + slides.length) % slides.length;
      slides[current]?.classList.add("active");
      dots[current]?.classList.add("active");
    };

    setSlide(0);
    if (slideshowTimer) clearInterval(slideshowTimer);
    slideshowTimer = setInterval(() => setSlide(current + 1), 5000);

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        if (slideshowTimer) clearInterval(slideshowTimer);
        setSlide(i);
        slideshowTimer = setInterval(() => setSlide(current + 1), 5000);
      });
    });
  }

  // Wait a tick so React has rendered slides into the DOM
  setTimeout(initSlideshow, 50);

  // ── Testimonials carousel ─────────────────────────────────
  function initTestimonials() {
    const track = document.getElementById("testimonialTrack") as HTMLElement | null;
    const testDots = document.querySelectorAll<HTMLElement>(".test-dot");
    const total = testDots.length;
    if (!track || !total) return;
    let current = 0;
    let timer: ReturnType<typeof setInterval>;

    const go = (index: number) => {
      current = ((index % total) + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      testDots.forEach((d, i) => d.classList.toggle("active", i === current));
    };

    document.getElementById("testPrev")?.addEventListener("click", () => go(current - 1));
    document.getElementById("testNext")?.addEventListener("click", () => go(current + 1));
    testDots.forEach((dot, i) => dot.addEventListener("click", () => go(i)));

    const wrap = track.closest(".testimonials-track-wrap");
    wrap?.addEventListener("mouseenter", () => clearInterval(timer));
    wrap?.addEventListener("mouseleave", () => { timer = setInterval(() => go(current + 1), 6000); });

    go(0);
    timer = setInterval(() => go(current + 1), 6000);
  }

  setTimeout(initTestimonials, 50);

  // ── Contact form ──────────────────────────────────────────
  const form = document.getElementById("contactForm") as HTMLFormElement | null;
  const successMsg = document.getElementById("formSuccess") as HTMLElement | null;
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector(".form-submit") as HTMLButtonElement | null;
    if (btn) { btn.textContent = "Sending…"; btn.disabled = true; }
    setTimeout(() => {
      form.reset();
      if (btn) { btn.textContent = "Send Message"; btn.disabled = false; }
      successMsg?.classList.add("show");
      setTimeout(() => successMsg?.classList.remove("show"), 5000);
    }, 1400);
  });

  // ── Scroll reveal ─────────────────────────────────────────
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  const observe = () => {
    document.querySelectorAll<HTMLElement>(".reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)").forEach((el) => observer.observe(el));
  };

  observe();
  // Re-observe after React renders new gallery items
  setTimeout(observe, 300);
  setTimeout(observe, 800);
}
