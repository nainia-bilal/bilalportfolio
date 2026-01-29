# Complete Contact Section & Footer Code

## ✅ Implementation Complete!

Your contact section now features a **50/50 split layout** on desktop (Contact Info on left, Form on right) and a beautiful footer with copyright text and social icons.

---

## 📄 Full HTML Code for Contact Section

Replace your entire contact section in **`contact.html`** with this:

```html
<!-- Contact Section -->
<section class="contact-section">
    <div class="container">
        <h2 class="section-title" data-i18n="contact.title">Get In Touch</h2>
        
        <div class="contact-wrapper">
            <!-- Left Side - Contact Info -->
            <div class="contact-info">
                <h3 data-i18n="contact.infoTitle">Contact Information</h3>
                <p class="contact-subtitle" data-i18n="contact.infoSubtitle">
                    Feel free to reach out to me through any of these channels
                </p>

                <div class="contact-items">
                    <div class="contact-item">
                        <div class="contact-icon whatsapp">
                            <i class="fab fa-whatsapp"></i>
                        </div>
                        <div class="contact-details">
                            <h4>WhatsApp</h4>
                            <a href="https://wa.me/21268775512" target="_blank">+212 687 755 12</a>
                        </div>
                    </div>

                    <div class="contact-item">
                        <div class="contact-icon email">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="contact-details">
                            <h4>Email</h4>
                            <a href="mailto:nainiabilal@gmail.com">nainiabilal@gmail.com</a>
                        </div>
                    </div>

                    <div class="contact-item">
                        <div class="contact-icon linkedin">
                            <i class="fab fa-linkedin"></i>
                        </div>
                        <div class="contact-details">
                            <h4>LinkedIn</h4>
                            <a href="https://www.linkedin.com/in/bilal-nainia" target="_blank">linkedin.com/in/bilal-nainia</a>
                        </div>
                    </div>

                    <div class="contact-item">
                        <div class="contact-icon github">
                            <i class="fab fa-github"></i>
                        </div>
                        <div class="contact-details">
                            <h4>GitHub</h4>
                            <a href="https://github.com/bilalnainia" target="_blank">github.com/bilalnainia</a>
                        </div>
                    </div>

                    <div class="contact-item">
                        <div class="contact-icon location">
                            <i class="fas fa-map-marker-alt"></i>
                        </div>
                        <div class="contact-details">
                            <h4 data-i18n="contact.location">Location</h4>
                            <a href="https://www.google.com/maps/place/Casablanca" target="_blank" data-i18n="contact.locationText">Casablanca, Morocco</a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side - Contact Form -->
            <div class="contact-form-wrapper">
                <h3 data-i18n="contact.formTitle">Send a Message</h3>
                <form id="contactForm" class="contact-form">
                    <div class="form-group">
                        <label for="name" data-i18n="contact.nameLabel">Your Name</label>
                        <input type="text" id="name" name="name" required>
                    </div>

                    <div class="form-group">
                        <label for="email" data-i18n="contact.emailLabel">Your Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>

                    <div class="form-group">
                        <label for="message" data-i18n="contact.messageLabel">Your Message</label>
                        <textarea id="message" name="message" rows="5" required></textarea>
                    </div>

                    <div class="form-buttons">
                        <button type="button" id="whatsappBtn" class="form-btn whatsapp-btn">
                            <i class="fab fa-whatsapp"></i>
                            <span data-i18n="contact.sendWhatsApp">Send via WhatsApp</span>
                        </button>
                        <button type="button" id="emailBtn" class="form-btn email-btn">
                            <i class="fas fa-envelope"></i>
                            <span data-i18n="contact.sendEmail">Send via Email</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</section>
```

---

## 📄 Full HTML Code for Footer

Add this **before the closing `</body>` tag** on **ALL pages** (index.html, about.html, education.html, exper.html, project.html, contact.html):

```html
<!-- Footer -->
<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-text">
                <p data-i18n="footer.copyright">© 2025 Bilal Nainia. All Rights Reserved</p>
            </div>
            <div class="footer-social">
                <a href="https://www.linkedin.com/in/bilal-nainia" target="_blank" aria-label="LinkedIn">
                    <i class="fab fa-linkedin"></i>
                </a>
                <a href="https://github.com/bilalnainia" target="_blank" aria-label="GitHub">
                    <i class="fab fa-github"></i>
                </a>
                <a href="https://wa.me/21268775512" target="_blank" aria-label="WhatsApp">
                    <i class="fab fa-whatsapp"></i>
                </a>
                <a href="mailto:nainiabilal@gmail.com" aria-label="Email">
                    <i class="fas fa-envelope"></i>
                </a>
                <a href="https://www.facebook.com/bilal.nainia" target="_blank" aria-label="Facebook">
                    <i class="fab fa-facebook"></i>
                </a>
            </div>
        </div>
    </div>
</footer>
```

---

## 🎨 Full CSS Code

Add this CSS to your **`css/style.css`** file:

### Contact Section CSS (50/50 Split Layout)

```css
/* ==========================================
   CONTACT SECTION
   ========================================== */
.contact-section {
    background: var(--bg-white);
}

.contact-wrapper {
    display: flex;
    gap: var(--spacing-lg);
    align-items: flex-start;
}

.contact-info {
    flex: 1;
}

.contact-form-wrapper {
    flex: 1;
}

.contact-info h3,
.contact-form-wrapper h3 {
    font-size: 1.8rem;
    color: var(--primary-dark);
    margin-bottom: var(--spacing-md);
}

.contact-subtitle {
    color: #666;
    margin-bottom: var(--spacing-lg);
    line-height: 1.6;
}

.contact-items {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
}

.contact-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: var(--bg-white);
    border-radius: 12px;
    border: 2px solid rgba(123, 84, 47, 0.1);
    box-shadow: 0 2px 8px var(--shadow);
    transition: all var(--transition-base);
}

.contact-item:hover {
    transform: translateY(-4px);
    border-color: var(--secondary-accent);
    box-shadow: 0 6px 16px rgba(182, 119, 29, 0.2);
}

body[dir="rtl"] .contact-item:hover {
    transform: translateY(-4px);
}

.contact-icon {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-light);
    font-size: 1.5rem;
    flex-shrink: 0;
}

.contact-icon.whatsapp {
    background: #25D366;
}

.contact-icon.email {
    background: #EA4335;
}

.contact-icon.linkedin {
    background: #0077B5;
}

.contact-icon.github {
    background: #333;
}

.contact-icon.location {
    background: var(--secondary-accent);
}

.contact-details {
    flex: 1;
}

.contact-details h4 {
    font-size: 1.1rem;
    color: var(--primary-dark);
    margin-bottom: 0.25rem;
}

.contact-details a {
    color: #666;
    text-decoration: none;
    transition: color var(--transition-base);
}

.contact-details a:hover {
    color: var(--secondary-accent);
}

/* Contact Form */
.contact-form {
    background: var(--bg-white);
    padding: var(--spacing-md);
    border-radius: 16px;
    border: 2px solid rgba(123, 84, 47, 0.1);
    box-shadow: 0 4px 16px var(--shadow);
}

.form-group {
    margin-bottom: var(--spacing-sm);
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: var(--primary-dark);
    font-weight: 500;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid rgba(123, 84, 47, 0.2);
    border-radius: 8px;
    font-family: var(--font-base);
    font-size: 1rem;
    transition: border-color var(--transition-base);
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--secondary-accent);
}

.form-buttons {
    display: flex;
    gap: 1rem;
    margin-top: var(--spacing-md);
}

.form-btn {
    flex: 1;
    min-width: 150px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 500;
    color: var(--text-light);
    cursor: pointer;
    transition: all var(--transition-base);
}

.whatsapp-btn {
    background: #25D366;
}

.whatsapp-btn:hover {
    background: #1ea952;
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
}

.email-btn {
    background: #EA4335;
}

.email-btn:hover {
    background: #d33426;
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(234, 67, 53, 0.4);
}
```

### Footer CSS

```css
/* ==========================================
   FOOTER
   ========================================== */
.footer {
    background: var(--primary-dark);
    color: var(--light-bg);
    padding: 2rem 0;
    margin-top: auto;
}

.footer-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1.5rem;
}

.footer-text p {
    margin: 0;
    font-size: 0.95rem;
    color: var(--light-bg);
}

.footer-social {
    display: flex;
    gap: 1rem;
}

.footer-social a {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(235, 235, 235, 0.1);
    color: var(--light-bg);
    border-radius: 50%;
    font-size: 1.1rem;
    transition: all var(--transition-base);
    border: 2px solid transparent;
}

.footer-social a:hover {
    background: var(--secondary-accent);
    border-color: var(--light-bg);
    transform: translateY(-3px);
}
```

### Responsive CSS (Mobile)

Add this to your responsive section:

```css
/* Mobile - Stack Vertically */
@media (max-width: 768px) {
    .contact-wrapper {
        flex-direction: column;
    }
    
    .footer-content {
        flex-direction: column;
        text-align: center;
    }
    
    .form-buttons {
        flex-direction: column;
    }
    
    .form-btn {
        width: 100%;
        min-width: auto;
    }
}
```

---

## 🌍 Multi-Language Support

The footer translations are already added to `i18n.js`:

- **English**: `"© 2025 Bilal Nainia. All Rights Reserved"`
- **French**: `"© 2025 Bilal Nainia. Tous droits réservés"`
- **Arabic**: `"© 2025 بلال نعينية. جميع الحقوق محفوظة"`

---

## ✅ Summary of Changes

### Desktop View:
- **Left Side (50%)**: Contact Info (Phone, Email, LinkedIn, GitHub, Location)
- **Right Side (50%)**: Contact Form with WhatsApp/Email buttons

### Mobile View:
- Contact Info stacks on top
- Contact Form displays below
- Footer text and icons stack vertically and center-align

### Footer Features:
- **Background Color**: `#7B542F` (Brown)
- **Text Color**: `#EBEBEB` (Light Gray)
- **Copyright Text**: Multi-language support
- **Social Icons**: LinkedIn, GitHub, WhatsApp, Email, Facebook (smaller, 36px)
- **Hover Effects**: Icons transform and change to golden brown

All code is ready to copy and paste directly! 🎉
