// Smooth scrolling for call-to-action button
document.getElementById('cta-btn').addEventListener('click', () => {
  document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
});

// Basic form handling
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for your message!');
  e.target.reset();
});