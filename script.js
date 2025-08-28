// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const navMenu = document.querySelector(".nav-menu");

mobileMenuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  mobileMenuBtn.querySelector("i").classList.toggle("fa-bars");
  mobileMenuBtn.querySelector("i").classList.toggle("fa-times");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    mobileMenuBtn.querySelector("i").classList.add("fa-bars");
    mobileMenuBtn.querySelector("i").classList.remove("fa-times");
  });
});

// Testimonial Slider
const testimonials = document.querySelectorAll(".testimonial");
const dots = document.querySelectorAll(".dot");
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonials.forEach((testimonial) => testimonial.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  testimonials[index].classList.add("active");
  dots[index].classList.add("active");
  currentTestimonial = index;
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const index = parseInt(dot.getAttribute("data-index"));
    showTestimonial(index);
  });
});

// Auto-rotate testimonials
setInterval(() => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}, 5000);

// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

// Contact Form Submission
const contactForm = document.getElementById("messageForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    // Simple validation
    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // In a real application, you would send this data to a server
    // For this example, we'll just show a success message
    alert(`Thank you for your message, ${name}! We will get back to you soon.`);
    contactForm.reset();
  });
}

// Newsletter Form Submission
const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = this.querySelector('input[type="email"]');
    const email = emailInput.value;

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert(`Thank you for subscribing with ${email}!`);
    emailInput.value = "";
  });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerHeight = document.querySelector("header").offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Sticky Header
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
    header.style.background = "#fff";
  } else {
    header.style.boxShadow = "none";
    header.style.background = "transparent";
  }
});

// Lazy Loading for Images
document.addEventListener("DOMContentLoaded", function () {
  const lazyImages = document.querySelectorAll("img");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          // Check if data-src exists, otherwise keep the existing src
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          img.classList.remove("lazy");
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach((img) => {
      // Only observe images that have data-src attribute
      if (img.dataset.src) {
        imageObserver.observe(img);
      }
    });
  }
});

// Animation on Scroll
function animateOnScroll() {
  const elements = document.querySelectorAll(
    ".service-card, .about-image, .contact-info"
  );

  elements.forEach((element) => {
    const position = element.getBoundingClientRect();

    // If element is in viewport
    if (position.top < window.innerHeight - 100) {
      element.style.opacity = 1;
      element.style.transform = "translateY(0)";
    }
  });
}

// Initialize elements with opacity 0 for animation
document
  .querySelectorAll(".service-card, .about-image, .contact-info")
  .forEach((element) => {
    element.style.opacity = 0;
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

// Listen for scroll events
window.addEventListener("scroll", animateOnScroll);
// Trigger once on load
window.addEventListener("load", animateOnScroll);

// Back to Top Button
const backToTopBtn = document.createElement("button");
backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
backToTopBtn.classList.add("back-to-top");
document.body.appendChild(backToTopBtn);

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTopBtn.style.opacity = "1";
    backToTopBtn.style.visibility = "visible";
  } else {
    backToTopBtn.style.opacity = "0";
    backToTopBtn.style.visibility = "hidden";
  }
});

// Add styles for back to top button
const backToTopStyles = document.createElement("style");
backToTopStyles.textContent = `
    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: var(--primary);
        color: white;
        border: none;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s, visibility 0.3s;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        z-index: 999;
    }
    
    .back-to-top:hover {
        background-color: var(--primary-dark);
    }
`;
document.head.appendChild(backToTopStyles);
// Partners section interaction
document.addEventListener("DOMContentLoaded", function () {
  const partnerCards = document.querySelectorAll(".partner-card");

  partnerCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.cursor = "pointer";
    });

    card.addEventListener("click", function () {
      // You can add functionality here for when a partner card is clicked
      // For example, opening a modal with more information
      console.log(
        "Partner card clicked: " + this.querySelector("h3").textContent
      );
    });
  });

  // Animate partner cards on scroll
  const partnerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".partner-card").forEach((card) => {
    card.style.opacity = 0;
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    partnerObserver.observe(card);
  });
});
// Leaflet.js Map Initialization for Nairobi location
function initMap() {
  // Coordinates for Le Grande Specialty Pharmacy in Nairobi
  const pharmacyLocation = [-1.268335, 36.806551];

  // Initialize map
  const map = L.map("leaflet-map").setView(pharmacyLocation, 16);

  // Add OpenStreetMap tiles
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  // Create a custom icon
  const pharmacyIcon = L.divIcon({
    className: "pharmacy-marker",
    html: '<i class="fas fa-clinic-medical"></i>',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

  // Add marker with custom icon
  L.marker(pharmacyLocation, { icon: pharmacyIcon })
    .addTo(map)
    .bindPopup(
      `
            <div class="map-popup">
                <h4>Le Grande Specialty Pharmacy</h4>
                <p>The Promenade, General Mathenge Drive</p>
                <p>Nairobi, Kenya</p>
                <a href="https://maps.app.goo.gl/RzAf5EkGAxmHbbWp9" target="_blank">Get Directions</a>
            </div>
        `
    )
    .openPopup();

  // Add click event to recenter map if needed
  map.on("click", function (e) {
    map.setView(pharmacyLocation, 16);
  });
}

// Add custom styles for the marker
const markerStyles = document.createElement("style");
markerStyles.textContent = `
    .pharmacy-marker {
        background-color: var(--primary);
        color: white;
        border-radius: 50%;
        text-align: center;
        line-height: 40px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        font-size: 18px;
    }
    
    .map-popup h4 {
        color: var(--primary);
        margin-bottom: 8px;
    }
    
    .map-popup p {
        margin: 5px 0;
    }
    
    .map-popup a {
        display: inline-block;
        margin-top: 10px;
        color: var(--primary);
        font-weight: 600;
    }
`;
document.head.appendChild(markerStyles);

// Initialize map when page loads
document.addEventListener("DOMContentLoaded", initMap);
