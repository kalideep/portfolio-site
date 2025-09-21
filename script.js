// Portfolio Website JavaScript
// Author: Daman Sharma
// Year: 2025

class PortfolioApp {
    constructor() {
        this.initSpline();
        this.init();
    }

    // Initialize Spline 3D Background
    async initSpline() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            console.log('Spline scene skipped due to reduced motion preference');
            return;
        }

        try {
            // Import Spline Runtime from jsDelivr
            const { Application } = await import('https://cdn.jsdelivr.net/npm/@splinetool/runtime@latest/build/runtime.min.js');
            
            const canvas = document.getElementById('spline-bg');
            if (!canvas) return;

            // Create Spline application
            const app = new Application(canvas);
            
            // TODO: Replace with your own .splinecode link
            // Example: "https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode"
            await app.load('https://prod.spline.design/5rXR0l4N1AXdRzhA/scene.splinecode');
            
            // Handle canvas resizing for responsiveness and sharpness
            const resizeCanvas = () => {
                const pixelRatio = window.devicePixelRatio || 1;
                const width = window.innerWidth;
                const height = window.innerHeight;
                
                canvas.width = width * pixelRatio;
                canvas.height = height * pixelRatio;
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';
                
                // Notify Spline of resize
                if (app.resize) {
                    app.resize();
                }
            };

            // Initial resize
            resizeCanvas();
            
            // Handle window resize
            window.addEventListener('resize', Utils.throttle(resizeCanvas, 100));
            
            console.log('Spline 3D scene loaded successfully');
            
        } catch (error) {
            console.warn('Failed to load Spline 3D scene:', error);
            // Fallback: canvas will show the solid color background
        }
    }

    init() {
        this.setupNavigation();
        this.setupAnimations();
        this.setupModal();
        this.setupTime();
        this.setupSparkle();
        this.setupSmoothScroll();
        this.updateCurrentYear();
    }

    // Navigation functionality
    setupNavigation() {
        const nav = document.getElementById('nav');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            lastScrollY = window.scrollY;
        });

        // Mobile menu toggle (if needed in future)
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));
                // Add active class to clicked link
                e.target.classList.add('active');
            });
        });
    }

    // Intersection Observer for scroll animations
    setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            observer.observe(section);
        });

        // Special animation for work cards
        const workCards = document.querySelectorAll('.work-card');
        workCards.forEach((card, index) => {
            // Enhanced mouse tracking for glow effect
            let isHovering = false;
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                card.style.setProperty('--mouse-x', x + '%');
                card.style.setProperty('--mouse-y', y + '%');
            });
 /* ===== Modern Work Section: Hover Video Preview ===== */

// List of your 6 YouTube video IDs
const WORK_VIDEOS = [
  "xqovZdMzX_c",
  "FhIYHY64ATY",
  "FryNW7QXQCc",
  "F3NJz2jJaKs",
  "XsCQ8NG6WV4",
  "VIHVnn95pZ0",
];

// Build a single work card
function createWorkCard(id) {
  const card = document.createElement("button");
  card.className = "work-card modern";
  card.type = "button";
  card.dataset.yt = id;
  card.setAttribute("aria-label", "Preview video");

  // Thumbnail
  const thumb = document.createElement("img");
  thumb.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  thumb.alt = "";
  card.appendChild(thumb);

  let iframe = null;
  let playing = false;

  const mountIframe = () => {
    if (playing) return;
    playing = true;
    iframe = document.createElement("iframe");
    iframe.allow = "autoplay; encrypted-media";
    iframe.allowFullscreen = true;
    iframe.src =
      `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=${id}`;
    card.appendChild(iframe);
  };

  const unmountIframe = () => {
    if (!playing) return;
    playing = false;
    iframe && iframe.remove();
    iframe = null;
  };

  // Hover preview
  card.addEventListener("mouseenter", mountIframe);
  card.addEventListener("mouseleave", unmountIframe);

  // Touch toggle (mobile)
  card.addEventListener("touchstart", (e) => {
    e.preventDefault();
    playing ? unmountIframe() : mountIframe();
  }, { passive: false });

  // Glow effect
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", ((e.clientX - r.left) / r.width * 100) + "%");
    card.style.setProperty("--mouse-y", ((e.clientY - r.top) / r.height * 100) + "%");
  });

  return card;
}

// Render Work section
function buildWorkSection() {
  const grid = document.getElementById("works");
  if (!grid) return;
  grid.innerHTML = "";
  WORK_VIDEOS.forEach(id => grid.appendChild(createWorkCard(id)));
}

document.addEventListener("DOMContentLoaded", buildWorkSection);
           

     workCards.forEach((card, index) => {
            // Enhanced mouse tracking for glow effect
            let isHovering = false;
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                card.style.setProperty('--mouse-x', x + '%');
                card.style.setProperty('--mouse-y', y + '%');
            });
            
            // Add tilt effect on hover
            card.addEventListener('mouseenter', (e) => {
                isHovering = true;
                card.style.transformOrigin = 'center center';
            });
            
            card.addEventListener('mousemove', (e) => {
                if (!isHovering) return;
                
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (e.clientX - centerX) / (rect.width / 2);
                const deltaY = (e.clientY - centerY) / (rect.height / 2);
                
                const tiltX = deltaY * 5; // Reduced tilt for subtlety
                const tiltY = deltaX * -5;
                
                card.style.transform = `translateY(-12px) scale(1.02) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            });
            
            card.addEventListener('mouseleave', () => {
                isHovering = false;
                card.style.transform = '';
            });
            
            // Staggered reveal animation
            card.style.animationDelay = `${index * 0.1}s`;
        });
            
            // Add tilt effect on hover
            card.addEventListener('mouseenter', (e) => {
                isHovering = true;
                card.style.transformOrigin = 'center center';
            });
            
            card.addEventListener('mousemove', (e) => {
                if (!isHovering) return;
                
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (e.clientX - centerX) / (rect.width / 2);
                const deltaY = (e.clientY - centerY) / (rect.height / 2);
                
                const tiltX = deltaY * 5; // Reduced tilt for subtlety
                const tiltY = deltaX * -5;
                
                card.style.transform = `translateY(-12px) scale(1.02) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            });
            
            card.addEventListener('mouseleave', () => {
                isHovering = false;
                card.style.transform = '';
            });
            
            // Staggered reveal animation
            card.style.animationDelay = `${index * 0.1}s`;
        });

        // Pause reviews scroll on hover
        const reviewsScroll = document.querySelector('.reviews-scroll');
        if (reviewsScroll) {
            reviewsScroll.addEventListener('mouseenter', () => {
                reviewsScroll.style.animationPlayState = 'paused';
            });
            
            reviewsScroll.addEventListener('mouseleave', () => {
                reviewsScroll.style.animationPlayState = 'running';
            });
        }
        
        // Duplicate reviews for seamless loop
        if (reviewsScroll) {
            const reviews = reviewsScroll.innerHTML;
            reviewsScroll.innerHTML = reviews + reviews;
        }
        
        // Logo hover effects
        const logoItems = document.querySelectorAll('.logo-item');
        logoItems.forEach(logo => {
            logo.addEventListener('mouseenter', () => {
                logoItems.forEach(otherLogo => {
                    if (otherLogo !== logo) {
                        otherLogo.style.opacity = '0.4';
                        otherLogo.style.transform = 'scale(0.9)';
                    }
                });
            });
            
            logo.addEventListener('mouseleave', () => {
                logoItems.forEach(otherLogo => {
                    otherLogo.style.opacity = '';
                    otherLogo.style.transform = '';
                });
            });
        });
        
        // Duplicate logos for seamless loop
        const logosScroll = document.querySelector('.logos-scroll');
        if (logosScroll) {
            const logos = logosScroll.innerHTML;
            logosScroll.innerHTML = logos + logos;
        }
    }

    // Modal functionality (simplified since no video experiments)
    setupModal() {
        // Modal functionality can be added here for future features
        console.log('Modal setup ready for future features');
    }

    // Local time display
    setupTime() {
        const timeElement = document.getElementById('localTime');
        
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                timeZone: 'America/Vancouver',
                hour12: false,
                hour: '2-digit',
                minute: '2-digit'
            });
            timeElement.textContent = `${timeString} PST`;
        };

        updateTime();
        setInterval(updateTime, 1000);
    }

    // Sparkle cursor follow effect
    setupSparkle() {
        const sparkle = document.getElementById('sparkle');
        const divider = document.querySelector('.hero-divider');
        
        if (!sparkle || !divider) return;

        let mouseX = 0;
        let mouseY = 0;
        let sparkleX = 0;
        let sparkleY = 0;
        const ease = 0.1;

        divider.addEventListener('mousemove', (e) => {
            const rect = divider.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        });

        const animateSparkle = () => {
            sparkleX += (mouseX - sparkleX) * ease;
            sparkleY += (mouseY - sparkleY) * ease;
            
            sparkle.style.transform = `translate(${sparkleX - 10}px, ${sparkleY - 10}px)`;
            requestAnimationFrame(animateSparkle);
        };

        animateSparkle();

        // Hide sparkle when not hovering
        divider.addEventListener('mouseenter', () => {
            sparkle.style.opacity = '1';
        });

        divider.addEventListener('mouseleave', () => {
            sparkle.style.opacity = '0.8';
        });
    }

    // Smooth scrolling for anchor links
    setupSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Update current year in footer
    updateCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
}

// Form handling
class ContactForm {
    constructor() {
        this.form = document.querySelector('.contact-form');
        this.init();
    }

    init() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        
        // Add form validation
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', this.validateField.bind(this));
            input.addEventListener('input', this.clearError.bind(this));
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        
        if (!this.validateForm()) {
            return;
        }

        const formData = new FormData(this.form);
        const submitButton = this.form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual Formspree integration)
        setTimeout(() => {
            this.showSuccess();
            this.form.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 1500);
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField({ target: input })) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        
        // Remove existing error
        this.clearError(e);
        
        if (!value && field.required) {
            this.showError(field, 'This field is required');
            return false;
        }
        
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(field, 'Please enter a valid email address');
                return false;
            }
        }
        
        return true;
    }

    showError(field, message) {
        field.classList.add('error');
        
        // Create error message if it doesn't exist
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            errorElement.style.cssText = `
                color: #ff4444;
                font-size: 0.875rem;
                margin-top: 0.5rem;
                display: block;
            `;
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
    }

    clearError(e) {
        const field = e.target;
        field.classList.remove('error');
        
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    showSuccess() {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.style.cssText = `
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.3);
            color: #22c55e;
            padding: 1rem;
            border-radius: 0.75rem;
            margin-bottom: 1rem;
            text-align: center;
        `;
        successMessage.textContent = 'Thanks for reaching out! I\'ll get back to you soon.';
        
        this.form.parentNode.insertBefore(successMessage, this.form);
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
}

// Utility functions
class Utils {
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.body.classList.add('reduce-motion');
    }
    
    // Initialize app components
    new PortfolioApp();
    new ContactForm();
    
    // Add CSS for reduced motion
    if (prefersReducedMotion) {
        const style = document.createElement('style');
        style.textContent = `
            .reduce-motion *,
            .reduce-motion *::before,
            .reduce-motion *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
        `;
        document.head.appendChild(style);
    }
});

// Handle window resize
window.addEventListener('resize', Utils.debounce(() => {
    // Recalculate any position-dependent elements
    console.log('Window resized');
}, 250));

// Performance monitoring (optional)
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log(`Page load time: ${Math.round(perfData.loadEventEnd - perfData.fetchStart)}ms`);
        }, 0);
    });
// ========== Work cards: tap to play WITH sound, per-video custom thumbnails ==========
(function () {
  // ---- Map every video to its own thumbnail ----
  const SHORT_LINKS = [
    { url: "https://youtube.com/shorts/AiPTq75kAvY?feature=share", thumb: "/thumbs/short-1.jpg", alt: "Short 1" },
    { url: "https://youtube.com/shorts/IXHl26WQtvw?feature=share",   thumb: "/thumbs/short-2.jpg", alt: "Short 2" },
    { url: "https://youtube.com/shorts/5VZQPRSe4n4?feature=share",  thumb: "/thumbs/short-3.jpg", alt: "Short 3" },
  ];

  const FILM_LINKS = [
    { url: "https://youtu.be/ajylMIlvEr0", thumb: "/thumbs/film-1.jpg", alt: "Film 1" },
    { url: "https://youtu.be/FhIYHY64ATY", thumb: "/thumbs/film-2.jpg", alt: "Film 2" },
    { url: "https://youtu.be/XsCQ8NG6WV4", thumb: "/thumbs/film-3.jpg", alt: "Film 3" },
    { url: "https://youtu.be/F3NJz2jJaKs", thumb: "/thumbs/film-4.jpg", alt: "Film 4" },
    { url: "https://youtu.be/sL0styk3TsY", thumb: "/thumbs/film-5.jpg", alt: "Film 5" },
    { url: "https://youtu.be/FryNW7QXQCc", thumb: "/thumbs/film-6.jpg", alt: "Film 6" },
  ];

  // ---- Helpers ----
  const ORIGIN = encodeURIComponent(location.origin);

  function getLink(item) { return item.url; }
  function getAlt(item)  { return item.alt || ""; }
  function getThumb(item){ return item.thumb; }

  function getYTId(url) {
    if (!url) return "";
    if (/youtube\.com\/shorts\//i.test(url)) return url.split("/shorts/")[1].split(/[?&#]/)[0];
    if (/youtu\.be\//i.test(url))           return url.split("youtu.be/")[1].split(/[?&#]/)[0];
    const m = url.match(/[?&]v=([^&]+)/);   if (m) return m[1];
    const e = url.match(/embed\/([^?&#]+)/);if (e) return e[1];
    return url;
  }

  // Inline player: start muted (autoplay allowed), then unmute via same gesture
  const ytEmbedInline = (id) =>
    `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${ORIGIN}`;

  // IFrame API (postMessage)
  function ytCommand(frame, func, args = []) {
    const w = frame && frame.contentWindow;
    if (!w) return;
    w.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  }
  function unmuteAndPlay(frame) {
    ytCommand(frame, "unMute");
    ytCommand(frame, "setVolume", [100]);
    ytCommand(frame, "playVideo");
  }
  function pauseVideo(frame) {
    ytCommand(frame, "pauseVideo");
  }

  // Listen for YT state changes (pause/end) without loading YT.Player object
  function attachYTStateListener(iframe, onState) {
    try {
      iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: iframe.id || "", channel: "widget" }), "*");
    } catch {}
    const handler = (e) => {
      if (e.source !== iframe.contentWindow) return;
      let data = e.data;
      if (typeof data === "string") { try { data = JSON.parse(data); } catch { return; } }
      if (!data) return;
      if (data.event === "onStateChange" && typeof data.info === "number") onState(data.info);
      else if (data.event === "infoDelivery" && data.info && typeof data.info.playerState === "number") onState(data.info.playerState);
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }

  // ---- Card: poster only; tap mounts player, unmutes, plays; pause/leave → thumbnail ----
  function createYTCard(item, isPortrait) {
    const link = getLink(item);
    const id   = getYTId(link);

    const card = document.createElement("div");
    card.className = `work-card ${isPortrait ? "portrait" : "landscape"}`;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.dataset.yt = id;
    Object.assign(card.style, { position: "relative", overflow: "hidden" });

    // Poster (your custom thumbnail)
    const img = document.createElement("img");
    img.src = getThumb(item);
    img.alt = getAlt(item);
    img.loading = "lazy";
    Object.assign(img.style, { display: "block", width: "100%", height: "100%", objectFit: "cover" });
    card.appendChild(img);

    let iframe = null;
    let frameLoaded = false;
    let isPlaying   = false;
    let detachStateListener = null;

    function unmount() {
      if (detachStateListener) { detachStateListener(); detachStateListener = null; }
      if (iframe) iframe.remove();
      iframe = null;
      frameLoaded = false;
      isPlaying = false;
      img.style.visibility = "visible";
    }

    function mountAndPlay() {
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.src = ytEmbedInline(id);
        Object.assign(iframe.style, {
          position: "absolute",
          inset: "0",
          width: "100%",
          height: "100%",
          border: "0",
          zIndex: "1",
        });
        iframe.addEventListener("load", () => {
          frameLoaded = true;
          unmuteAndPlay(iframe); // same gesture → allowed
          isPlaying = true;
          // revert to thumb on pause/end
          detachStateListener = attachYTStateListener(iframe, (state) => {
            // 2 = Paused, 0 = Ended, 5 = Video cued
            if (state === 2 || state === 0 || state === 5) unmount();
          });
        }, { once: true });

        img.style.visibility = "hidden"; // hide poster under the player
        card.appendChild(iframe);
      } else {
        unmuteAndPlay(iframe);
        isPlaying = true;
      }
    }

    // Tap/click to mount + unmute + play
    card.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      mountAndPlay();
    }, { passive: false });

    // Keyboard accessibility
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        mountAndPlay();
      }
    });

    // Click again pauses (state listener will unmount → thumb returns)
    card.addEventListener("click", (e) => {
      if (iframe && isPlaying) {
        e.preventDefault();
        pauseVideo(iframe);
      }
    });

    // Mouse leaves card → revert to thumbnail
    card.addEventListener("mouseleave", () => { unmount(); });

    return card;
  }

  // ---- Build grids ----
  function buildGrids() {
    const portraitGrid  = document.getElementById("worksPortrait");   // shorts (portrait)
    const landscapeGrid = document.getElementById("worksLandscape");  // films (landscape)

    if (portraitGrid) {
      portraitGrid.innerHTML = "";
      SHORT_LINKS.forEach((item) => portraitGrid.appendChild(createYTCard(item, true)));
    }
    if (landscapeGrid) {
      landscapeGrid.innerHTML = "";
      FILM_LINKS.forEach((item) => landscapeGrid.appendChild(createYTCard(item, false)));
    }
  }

  // init
  buildGrids();
})();



// Call once after DOM is ready
(function(){
  const el = document.getElementById('work');
  if(!el) return;
  // Example: switch palette at runtime
  el.style.setProperty('--aurora-1', '255 94 188'); // pink
  el.style.setProperty('--aurora-2', '64 160 255'); // blue
  el.style.setProperty('--aurora-3', '120 255 173'); // mint
})();

}