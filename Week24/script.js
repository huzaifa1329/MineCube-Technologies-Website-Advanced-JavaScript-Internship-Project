// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinksDiv = document.getElementById('navLinks');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinksDiv.classList.toggle('active');
  });
}

// Testimonial API
fetch("https://dummyjson.com/comments")
  .then(res => res.json())
  .then(data => {
    const review = document.getElementById("review");
    if (review) {
      let text = data.body;

      // Capitalize first letter
      text = text.charAt(0).toUpperCase() + text.slice(1);

      // Add quotes for better UI
      review.innerText = "“" + text + "”";
    }
  })
  .catch(() => {
    const review = document.getElementById("review");
    if (review) {
      review.innerText = "“Incredible work ethic and innovative solutions - highly recommend HN Tech!”";
    }
  });

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("📩 Thank you! Our team will get back to you within 24 hours.");
    contactForm.reset();
  });
}