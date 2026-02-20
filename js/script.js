// Simple JavaScript for interactivity

// Button click event
document.getElementById('helloBtn').addEventListener('click', function() {
    alert('Hello! Welcome to your first website! 🎉');
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thanks for your message! I will get back to you soon.');
    this.reset(); // Clear the form
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log('Welcome to your website!');
