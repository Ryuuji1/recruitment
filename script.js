// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Modal functionality
const modal = document.getElementById('signup-modal');
const ctaBtn = document.getElementById('cta-signup');
const closeBtn = document.querySelector('.close');

if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        window.location.href = 'videos.html';
    });
}

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Form handling for user sign-up
const userForm = document.getElementById('user-form');
if (userForm) {
    userForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Basic validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const cv = document.getElementById('cv').files[0];
        const contactMethod = document.getElementById('contact-method').value;

        if (!name || !email || !cv || !contactMethod) {
            alert('Please fill in all required fields.');
            return;
        }

        // Simulate form submission
        alert('Form submitted successfully! Check your email for confirmation.');
        // TODO: Integrate with Google Drive API
        // Requires Google API credentials and OAuth setup
        // Use Google API Client Library to upload CV to Drive
    });
}

// Toggle other contact method field
const contactMethodSelect = document.getElementById('contact-method');
const otherMethodInput = document.getElementById('other-method');

if (contactMethodSelect) {
    contactMethodSelect.addEventListener('change', () => {
        if (contactMethodSelect.value === 'other') {
            otherMethodInput.style.display = 'block';
            otherMethodInput.required = true;
        } else {
            otherMethodInput.style.display = 'none';
            otherMethodInput.required = false;
        }
    });
}

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('message').value;

        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }

        // Simulate email sending
        alert('Message sent successfully!');
    });
}

// Donation button (placeholder for G-Cash integration)
const donateBtn = document.getElementById('donate-btn');
if (donateBtn) {
    donateBtn.addEventListener('click', () => {
        // Placeholder for G-Cash payment integration
        alert('Redirecting to G-Cash payment...');
    });
}

// FAQ expand/collapse (placeholder)
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});