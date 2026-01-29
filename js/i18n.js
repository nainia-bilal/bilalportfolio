// ==========================================
// INTERNATIONALIZATION (i18n) MODULE
// Supports: English (EN), French (FR), Arabic (AR)
// ==========================================

const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.education': 'Education',
        'nav.experience': 'Experience',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',

        // Hero Section
        'hero.iam': 'I am a',
        'hero.role1': 'Management Student',
        'hero.role2': 'Full Stack Developer',

        // About Section
        'about.title': 'About Me',
        'about.bio': `Hello! I'm <span class="highlight">Bilal Nainia</span>, a passionate and dedicated individual pursuing 
                     dual paths in technology and business. As a Full Stack Web Development student, I am honing my skills in 
                     creating dynamic, responsive, and user-friendly web applications. My technical journey encompasses modern 
                     technologies and frameworks that shape the digital landscape of today and tomorrow.
                     <br><br>
                     Simultaneously, I am pursuing Management Sciences, which provides me with a unique perspective that bridges 
                     the gap between technical innovation and strategic business thinking. This dual expertise allows me to not 
                     only build robust digital solutions but also understand the business context and user needs that drive 
                     successful projects.
                     <br><br>
                     My approach to development is characterized by attention to detail, a commitment to best practices, and a 
                     continuous drive for learning and improvement. I believe in creating solutions that are not just functional, 
                     but elegant, efficient, and impactful. Whether it's crafting a seamless user interface or architecting a 
                     complex backend system, I bring dedication and precision to every project I undertake.`,
        'about.hardSkills': 'Hard Skills',
        'about.softSkills': 'Soft Skills',

        // Skills
        'skills.disciplined': 'Disciplined',
        'skills.hardworking': 'Hardworking',
        'skills.perfectionist': 'Perfectionist',
        'skills.teamwork': 'Team Player',
        'skills.creative': 'Creative',
        'skills.communicative': 'Communicative',
        'skills.problemSolver': 'Problem Solver',
        'skills.motivated': 'Self-Motivated',

        // Education Section
        'education.title': 'Education',
        'education.bac.title': 'Baccalaureate in Physical Sciences',
        'education.bac.option': '(French Option)',
        'education.bac.year': '2024-2025',
        'education.university.name': 'Hassan II University Ain Chock Casablanca',
        'education.university.major': 'Major: Management Sciences',
        'education.university.year': '1st Year',
        'education.training.institution': 'Nouacer Wings Tech',
        'education.training.program': 'Training: Full Stack Development',
        'education.training.date': '11/2026 - 05/2026',

        // Experience Section
        'experience.title': 'Professional Experience',
        'experience.exp1.date': 'Jan 2025 - Mar 2025',
        'experience.exp1.title': 'Frontend Developer Intern',
        'experience.exp1.company': 'Tech Solutions Co.',
        'experience.exp1.desc1': 'Developed responsive web interfaces using HTML, CSS, and JavaScript',
        'experience.exp1.desc2': 'Collaborated with design team to implement UI/UX improvements',
        'experience.exp1.desc3': 'Optimized website performance and ensured cross-browser compatibility',
        'experience.exp2.date': 'Jun 2024 - Aug 2024',
        'experience.exp2.title': 'Web Development Trainee',
        'experience.exp2.company': 'Digital Innovation Hub',
        'experience.exp2.desc1': 'Participated in full-stack development projects using modern frameworks',
        'experience.exp2.desc2': 'Implemented RESTful APIs and integrated third-party services',
        'experience.exp2.desc3': 'Gained hands-on experience with version control and agile methodologies',
        'experience.exp3.date': 'Mar 2024 - May 2024',
        'experience.exp3.title': 'Project Coordinator Assistant',
        'experience.exp3.company': 'Management Solutions Ltd.',
        'experience.exp3.desc1': 'Assisted in coordinating multiple client projects and managing timelines',
        'experience.exp3.desc2': 'Facilitated communication between technical and business teams',
        'experience.exp3.desc3': 'Contributed to process improvement initiatives and documentation',

        // Projects Section
        'projects.title': 'My Projects',
        'projects.viewProject': 'View Project',
        'projects.project1.title': 'E-Commerce Platform',
        'projects.project1.description': 'A modern, fully responsive e-commerce platform with shopping cart, payment integration, and user authentication features.',
        'projects.project2.title': 'Task Management App',
        'projects.project2.description': 'An intuitive task management application with drag-and-drop functionality, real-time updates, and team collaboration features.',
        'projects.project3.title': 'Weather Dashboard',
        'projects.project3.description': 'A beautiful weather dashboard showing real-time weather data, forecasts, and interactive maps for multiple locations.',
        'projects.project4.title': 'Portfolio Builder',
        'projects.project4.description': 'An interactive portfolio builder tool allowing users to create, customize, and deploy their professional portfolios with ease.',

        // Contact Section
        'contact.title': 'Get In Touch',
        'contact.infoTitle': 'Contact Information',
        'contact.infoSubtitle': 'Feel free to reach out to me through any of these channels',
        'contact.location': 'Location',
        'contact.locationText': 'Casablanca, Morocco',
        'contact.formTitle': 'Send a Message',
        'contact.nameLabel': 'Your Name',
        'contact.emailLabel': 'Your Email',
        'contact.messageLabel': 'Your Message',
        'contact.sendWhatsApp': 'Send via WhatsApp',
        'contact.sendEmail': 'Send via Email',

        // Footer
        'footer.copyright': '© 2025 Bilal Nainia. All Rights Reserved',
    },

    fr: {
        // Navigation
        'nav.home': 'Accueil',
        'nav.about': 'À propos',
        'nav.education': 'Éducation',
        'nav.experience': 'Expérience',
        'nav.projects': 'Projets',
        'nav.contact': 'Contact',

        // Hero Section
        'hero.iam': 'Je suis',
        'hero.role1': 'Étudiant en Management',
        'hero.role2': 'Développeur Full Stack',

        // About Section
        'about.title': 'À Propos de Moi',
        'about.bio': `Bonjour! Je suis <span class="highlight">Bilal Nainia</span>, une personne passionnée et dévouée poursuivant 
                     deux voies en technologie et en gestion. En tant qu'étudiant en développement Web Full Stack, je perfectionne mes 
                     compétences dans la création d'applications web dynamiques, responsives et conviviales. Mon parcours technique 
                     englobe les technologies et frameworks modernes qui façonnent le paysage numérique d'aujourd'hui et de demain.
                     <br><br>
                     Simultanément, je poursuis des études en Sciences de Gestion, ce qui me donne une perspective unique qui comble 
                     le fossé entre l'innovation technique et la réflexion stratégique d'entreprise. Cette double expertise me permet 
                     non seulement de créer des solutions numériques robustes, mais aussi de comprendre le contexte commercial et les 
                     besoins des utilisateurs qui favorisent des projets réussis.
                     <br><br>
                     Mon approche du développement se caractérise par l'attention aux détails, un engagement envers les meilleures 
                     pratiques et une volonté continue d'apprentissage et d'amélioration. Je crois en la création de solutions qui ne 
                     sont pas seulement fonctionnelles, mais élégantes, efficaces et percutantes. Que ce soit pour créer une interface 
                     utilisateur fluide ou concevoir un système backend complexe, j'apporte dévouement et précision à chaque projet.`,
        'about.hardSkills': 'Compétences Techniques',
        'about.softSkills': 'Compétences Humaines',

        // Skills
        'skills.disciplined': 'Discipliné',
        'skills.hardworking': 'Travailleur',
        'skills.perfectionist': 'Perfectionniste',
        'skills.teamwork': 'Esprit d\'équipe',
        'skills.creative': 'Créatif',
        'skills.communicative': 'Communicatif',
        'skills.problemSolver': 'Résolveur de Problèmes',
        'skills.motivated': 'Autonome',

        // Education Section
        'education.title': 'Éducation',
        'education.bac.title': 'Baccalauréat en Sciences Physiques',
        'education.bac.option': '(Option Française)',
        'education.bac.year': '2024-2025',
        'education.university.name': 'Université Hassan II Ain Chock Casablanca',
        'education.university.major': 'Spécialité: Sciences de Gestion',
        'education.university.year': '1ère Année',
        'education.training.institution': 'Nouacer Wings Tech',
        'education.training.program': 'Formation: Développement Full Stack',
        'education.training.date': '11/2026 - 05/2026',

        // Experience Section
        'experience.title': 'Expérience Professionnelle',
        'experience.exp1.date': 'Jan 2025 - Mar 2025',
        'experience.exp1.title': 'Stagiaire Développeur Frontend',
        'experience.exp1.company': 'Tech Solutions Co.',
        'experience.exp1.desc1': 'Développement d\'interfaces web réactives avec HTML, CSS et JavaScript',
        'experience.exp1.desc2': 'Collaboration avec l\'équipe de design pour améliorer UI/UX',
        'experience.exp1.desc3': 'Optimisation des performances et compatibilité multi-navigateurs',
        'experience.exp2.date': 'Juin 2024 - Août 2024',
        'experience.exp2.title': 'Stagiaire Développement Web',
        'experience.exp2.company': 'Digital Innovation Hub',
        'experience.exp2.desc1': 'Participation à des projets full-stack avec frameworks modernes',
        'experience.exp2.desc2': 'Implementation d\'APIs RESTful et intégration de services tiers',
        'experience.exp2.desc3': 'Expérience pratique avec contrôle de version et méthodologies agiles',
        'experience.exp3.date': 'Mar 2024 - Mai 2024',
        'experience.exp3.title': 'Assistant Coordinateur de Projet',
        'experience.exp3.company': 'Management Solutions Ltd.',
        'experience.exp3.desc1': 'Assistance dans la coordination de projets clients multiples',
        'experience.exp3.desc2': 'Facilitation de la communication entre équipes techniques et commerciales',
        'experience.exp3.desc3': 'Contribution aux initiatives d\'amélioration des processus',

        // Projects Section
        'projects.title': 'Mes Projets',
        'projects.viewProject': 'Voir le Projet',
        'projects.project1.title': 'Plateforme E-Commerce',
        'projects.project1.description': 'Une plateforme e-commerce moderne et responsive avec panier, intégration de paiement et authentification utilisateur.',
        'projects.project2.title': 'Application de Gestion de Tâches',
        'projects.project2.description': 'Une application intuitive de gestion de tâches avec fonctionnalité glisser-déposer, mises à jour en temps réel et collaboration d\'équipe.',
        'projects.project3.title': 'Tableau de Bord Météo',
        'projects.project3.description': 'Un magnifique tableau de bord météo affichant des données en temps réel, des prévisions et des cartes interactives pour plusieurs emplacements.',
        'projects.project4.title': 'Constructeur de Portfolio',
        'projects.project4.description': 'Un outil interactif permettant aux utilisateurs de créer, personnaliser et déployer facilement leurs portfolios professionnels.',

        // Contact Section
        'contact.title': 'Contactez-Moi',
        'contact.infoTitle': 'Informations de Contact',
        'contact.infoSubtitle': 'N\'hésitez pas à me contacter via ces canaux',
        'contact.location': 'Localisation',
        'contact.locationText': 'Casablanca, Maroc',
        'contact.formTitle': 'Envoyer un Message',
        'contact.nameLabel': 'Votre Nom',
        'contact.emailLabel': 'Votre Email',
        'contact.messageLabel': 'Votre Message',
        'contact.sendWhatsApp': 'Envoyer via WhatsApp',
        'contact.sendEmail': 'Envoyer via Email',

        // Footer
        'footer.copyright': '© 2025 Bilal Nainia. Tous droits réservés',
    },

    ar: {
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.about': 'نبذة عني',
        'nav.education': 'التعليم',
        'nav.experience': 'الخبرة',
        'nav.projects': 'المشاريع',
        'nav.contact': 'التواصل',

        // Hero Section
        'hero.iam': 'أنا',
        'hero.role1': 'طالب في علوم التسيير',
        'hero.role2': 'مطور ويب متكامل',

        // About Section
        'about.title': 'نبذة عني',
        'about.bio': `مرحبا! أنا <span class="highlight">بلال نعينية</span>، شخص متحمس ومكرس يسعى لمتابعة 
                     مسارين في التكنولوجيا والأعمال. كطالب في تطوير الويب المتكامل، أقوم بصقل مهاراتي في 
                     إنشاء تطبيقات ويب ديناميكية ومتجاوبة وسهلة الاستخدام. تشمل رحلتي التقنية التقنيات 
                     والأطر الحديثة التي تشكل المشهد الرقمي اليوم وغداً.
                     <br><br>
                     في الوقت نفسه، أتابع دراسة علوم التسيير، مما يمنحني منظوراً فريداً يربط بين 
                     الابتكار التقني والتفكير الاستراتيجي للأعمال. تتيح لي هذه الخبرة المزدوجة ليس فقط 
                     بناء حلول رقمية قوية، ولكن أيضاً فهم السياق التجاري واحتياجات المستخدمين التي تدفع 
                     المشاريع الناجحة.
                     <br><br>
                     يتميز نهجي في التطوير بالاهتمام بالتفاصيل والالتزام بأفضل الممارسات والدافع المستمر 
                     للتعلم والتحسين. أؤمن بإنشاء حلول ليست وظيفية فحسب، بل أنيقة وفعالة ومؤثرة. سواء كان 
                     الأمر يتعلق بصياغة واجهة مستخدم سلسة أو تصميم نظام خلفي معقد، أحمل التفاني والدقة في كل 
                     مشروع أقوم به.`,
        'about.hardSkills': 'المهارات التقنية',
        'about.softSkills': 'المهارات الشخصية',

        // Skills
        'skills.disciplined': 'منضبط',
        'skills.hardworking': 'مجتهد',
        'skills.perfectionist': 'دقيق',
        'skills.teamwork': 'روح الفريق',
        'skills.creative': 'مبدع',
        'skills.communicative': 'تواصلي',
        'skills.problemSolver': 'حل المشاكل',
        'skills.motivated': 'ذاتي التحفيز',

        // Education Section
        'education.title': 'التعليم',
        'education.bac.title': 'بكالوريا في العلوم الفيزيائية',
        'education.bac.option': '(خيار فرنسي)',
        'education.bac.year': '2024-2025',
        'education.university.name': 'جامعة الحسن الثاني عين الشق الدار البيضاء',
        'education.university.major': 'التخصص: علوم التسيير',
        'education.university.year': 'السنة الأولى',
        'education.training.institution': 'نواصر وينجز تيك',
        'education.training.program': 'تدريب: تطوير ويب متكامل',
        'education.training.date': '11/2026 - 05/2026',

        // Experience Section
        'experience.title': 'الخبرة المهنية',
        'experience.exp1.date': 'يناير 2025 - مارس 2025',
        'experience.exp1.title': 'متدرب مطور واجهات أمامية',
        'experience.exp1.company': 'شركة الحلول التقنية',
        'experience.exp1.desc1': 'تطوير واجهات ويب متجاوبة باستخدام HTML و CSS و JavaScript',
        'experience.exp1.desc2': 'التعاون مع فريق التصميم لتحسين تجربة المستخدم',
        'experience.exp1.desc3': 'تحسين أداء الموقع وضمان التوافق مع جميع المتصفحات',
        'experience.exp2.date': 'يونيو 2024 - أغسطس 2024',
        'experience.exp2.title': 'متدرب تطوير ويب',
        'experience.exp2.company': 'مركز الابتكار الرقمي',
        'experience.exp2.desc1': 'المشاركة في مشاريع تطوير متكامل باستخدام أطر عمل حديثة',
        'experience.exp2.desc2': 'تنفيذ واجهات برمجية RESTful ودمج خدمات طرف ثالث',
        'experience.exp2.desc3': 'اكتساب خبرة عملية في التحكم بالإصدارات والمنهجيات الرشيقة',
        'experience.exp3.date': 'مارس 2024 - مايو 2024',
        'experience.exp3.title': 'مساعد منسق المشاريع',
        'experience.exp3.company': 'حلول الإدارة المحدودة',
        'experience.exp3.desc1': 'المساعدة في تنسيق مشاريع العملاء المتعددة وإدارة الجداول الزمنية',
        'experience.exp3.desc2': 'تسهيل التواصل بين الفرق التقنية والتجارية',
        'experience.exp3.desc3': 'المساهمة في مبادرات تحسين العمليات',

        // Projects Section
        'projects.title': 'مشاريعي',
        'projects.viewProject': 'عرض المشروع',
        'projects.project1.title': 'منصة التجارة الإلكترونية',
        'projects.project1.description': 'منصة تجارة إلكترونية حديثة ومتجاوبة بالكامل مع سلة التسوق وتكامل الدفع ومصادقة المستخدم.',
        'projects.project2.title': 'تطبيق إدارة المهام',
        'projects.project2.description': 'تطبيق بديهي لإدارة المهام مع وظيفة السحب والإفلات والتحديثات في الوقت الفعلي وميزات التعاون الجماعي.',
        'projects.project3.title': 'لوحة معلومات الطقس',
        'projects.project3.description': 'لوحة معلومات جميلة للطقس تعرض بيانات الطقس في الوقت الفعلي والتوقعات والخرائط التفاعلية لمواقع متعددة.',
        'projects.project4.title': 'منشئ ملف التعريف',
        'projects.project4.description': 'أداة تفاعلية تتيح للمستخدمين إنشاء ملفات تعريفهم المهنية وتخصيصها ونشرها بسهولة.',

        // Contact Section
        'contact.title': 'تواصل معي',
        'contact.infoTitle': 'معلومات الاتصال',
        'contact.infoSubtitle': 'لا تتردد في التواصل معي عبر أي من هذه القنوات',
        'contact.location': 'الموقع',
        'contact.locationText': 'الدار البيضاء، المغرب',
        'contact.formTitle': 'إرسال رسالة',
        'contact.nameLabel': 'اسمك',
        'contact.emailLabel': 'بريدك الإلكتروني',
        'contact.messageLabel': 'رسالتك',
        'contact.sendWhatsApp': 'إرسال عبر واتساب',
        'contact.sendEmail': 'إرسال عبر البريد',

        // Footer
        'footer.copyright': '© 2025 بلال نعينية. جميع الحقوق محفوظة',
    }
};

// Current language state
let currentLang = 'en';

// Initialize i18n
function initI18n() {
    // Get saved language from localStorage or default to 'en'
    currentLang = localStorage.getItem('preferredLanguage') || 'en';

    // Set initial language
    setLanguage(currentLang);

    // Add event listeners to language buttons
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
}

// Set language function
function setLanguage(lang) {
    currentLang = lang;

    // Save to localStorage
    localStorage.setItem('preferredLanguage', lang);

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update text direction (RTL for Arabic, LTR for others)
    if (lang === 'ar') {
        document.body.setAttribute('dir', 'rtl');
    } else {
        document.body.setAttribute('dir', 'ltr');
    }

    // Update all translatable elements
    updateTranslations();

    // Update active button
    updateActiveButton(lang);

    // Restart typing animation if on home page
    if (typeof restartTypingAnimation === 'function') {
        restartTypingAnimation();
    }
}

// Update translations on the page
function updateTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');

    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = translations[currentLang][key];

        if (translation) {
            // Check if translation contains HTML
            if (translation.includes('<')) {
                element.innerHTML = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
}

// Update active language button
function updateActiveButton(lang) {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Get translation
function getTranslation(key) {
    return translations[currentLang][key] || key;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
} else {
    initI18n();
}

// Export for use in other modules
window.i18n = {
    setLanguage,
    getTranslation,
    getCurrentLang: () => currentLang
};
