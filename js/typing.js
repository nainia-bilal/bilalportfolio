// ==========================================
// TYPING ANIMATION MODULE
// Creates dynamic typing effect on hero section
// ==========================================

// Typing animation variables
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

// Get the roles from translations or use defaults
function getTypingRoles() {
    if (window.i18n && typeof window.i18n.getTranslation === 'function') {
        return [
            window.i18n.getTranslation('hero.role1'),
            window.i18n.getTranslation('hero.role2')
        ];
    }
    return ['Management Student', 'Full Stack Developer'];
}

// Typing animation function
function typeText() {
    const typedTextElement = document.querySelector('.typed-text');

    // Check if element exists (only on index.html)
    if (!typedTextElement) return;

    const roles = getTypingRoles();
    const currentRole = roles[typingIndex];

    // Typing speed (SLOWED DOWN)
    const typingSpeed = isDeleting ? 80 : 120; // Slower typing (was 50/100)
    const pauseEnd = 3000; // Pause at end of word (was 2000)
    const pauseStart = 800; // Pause before starting new word (was 500)

    if (isDeleting) {
        // Remove character
        typedTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        // If word is deleted, move to next word
        if (charIndex === 0) {
            isDeleting = false;
            typingIndex = (typingIndex + 1) % roles.length;
            typingTimeout = setTimeout(typeText, pauseStart);
            return;
        }
    } else {
        // Add character
        typedTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        // If word is complete, start deleting
        if (charIndex === currentRole.length) {
            isDeleting = true;
            typingTimeout = setTimeout(typeText, pauseEnd);
            return;
        }
    }

    // Continue typing/deleting
    typingTimeout = setTimeout(typeText, typingSpeed);
}

// Restart typing animation (called when language changes)
function restartTypingAnimation() {
    // Clear existing timeout
    if (typingTimeout) {
        clearTimeout(typingTimeout);
    }

    // Reset variables
    typingIndex = 0;
    charIndex = 0;
    isDeleting = false;

    // Start typing
    const typedTextElement = document.querySelector('.typed-text');
    if (typedTextElement) {
        typedTextElement.textContent = '';
        typeText();
    }
}

// Initialize typing animation when DOM is ready
function initTypingAnimation() {
    const typedTextElement = document.querySelector('.typed-text');

    // Only run if element exists (on index.html)
    if (typedTextElement) {
        // Wait a bit before starting to ensure i18n is loaded
        setTimeout(() => {
            typeText();
        }, 500);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTypingAnimation);
} else {
    initTypingAnimation();
}

// Make restart function available globally
window.restartTypingAnimation = restartTypingAnimation;
