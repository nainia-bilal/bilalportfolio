// ==========================================
// CONTACT FORM MODULE
// Handles form submission via WhatsApp and Email
// ==========================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const emailBtn = document.getElementById('emailBtn');

    // Check if elements exist (only on contact.html)
    if (!form || !whatsappBtn || !emailBtn) return;

    // WhatsApp Button Handler
    whatsappBtn.addEventListener('click', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Validate form
        if (!validateForm(name, email, message)) {
            return;
        }

        // Format WhatsApp message
        const whatsappMessage = `Hello! My name is ${name}.\nEmail: ${email}\n\nMessage:\n${message}`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(whatsappMessage);

        // WhatsApp number (replace with your number)
        const phoneNumber = '21268775512';

        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappURL, '_blank');

        // Clear form
        form.reset();
    });

    // Email Button Handler
    emailBtn.addEventListener('click', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Validate form
        if (!validateForm(name, email, message)) {
            return;
        }

        // Format email
        const subject = `Portfolio Contact from ${name}`;
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

        // Encode for mailto
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(body);

        // Create mailto URL
        const mailtoURL = `mailto:nainiabilal@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;

        // Open email client
        window.location.href = mailtoURL;

        // Clear form
        form.reset();
    });
}

// Form validation function
function validateForm(name, email, message) {
    // Check if all fields are filled
    if (!name || !email || !message) {
        showAlert('Please fill in all fields', 'error');
        return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('Please enter a valid email address', 'error');
        return false;
    }

    // Validate name (at least 2 characters)
    if (name.trim().length < 2) {
        showAlert('Name must be at least 2 characters long', 'error');
        return false;
    }

    // Validate message (at least 10 characters)
    if (message.trim().length < 10) {
        showAlert('Message must be at least 10 characters long', 'error');
        return false;
    }

    return true;
}

// Show alert function (simple alert for now)
function showAlert(message, type) {
    alert(message);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
} else {
    initContactForm();
}
