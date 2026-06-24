/* -------------------------------------------------------------
   Mehul Kamble | Data Analyst Portfolio Main Interactivity Script
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    initScrollHeader();
    initScrollSections();
    initCertViewer();
    initScrollReveal();
    initContactForm();
});

/* ==========================================================================
   Theme Toggle System (Light/Dark)
   ========================================================================== */
function initThemeToggle() {
    const themeBtn = document.getElementById('themeToggleBtn');
    if (!themeBtn) return;

    // Check saved theme or system default
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add('light-theme');
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const activeTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('portfolio-theme', activeTheme);
        
        // Redraw K-Means simulation grid line colors if it exists
        if (typeof drawKMeans === 'function') {
            setTimeout(drawKMeans, 50);
        }
    });
}

/* ==========================================================================
   Mobile Nav Menu Toggle
   ========================================================================== */
function initMobileMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-links a');

    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Close menu when clicking link items
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.textContent = '☰';
        });
    });
}

/* ==========================================================================
   Floating Sticky Header
   ========================================================================== */
function initScrollHeader() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   Active Navigation Links Highlight
   ========================================================================== */
function initScrollSections() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   Certificate PDF Viewer Modal
   ========================================================================== */
function initCertViewer() {
    const certCards = document.querySelectorAll('.cert-card');
    const modal = document.getElementById('certModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalFrame = document.getElementById('modalFrame');
    const modalClose = document.getElementById('modalClose');

    if (!modal || !modalFrame || !modalClose) return;

    certCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const pdfUrl = card.getAttribute('href');
            const certName = card.querySelector('.cert-name').textContent;

            modalTitle.textContent = certName;
            modalFrame.setAttribute('src', pdfUrl);
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Disable scroll background
        });
    });

    // Close Modal Handler
    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modalFrame.setAttribute('src', '');
        }, 300);
        document.body.style.overflow = '';
    };

    modalClose.addEventListener('click', closeModal);
    
    // Close on click background
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Esc key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Fire only once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

/* ==========================================================================
   Contact Form Validation & Simulation
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('formName');
        const emailInput = document.getElementById('formEmail');
        const subjectInput = document.getElementById('formSubject');
        const messageInput = document.getElementById('formMessage');
        const submitBtn = form.querySelector('button[type="submit"]');

        // Basic check
        if (!nameInput.value || !emailInput.value || !messageInput.value) {
            alert('Please fill out all required fields.');
            return;
        }

        // Show sending state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <div style="display: inline-block; width: 16px; height: 16px; border: 2px solid rgba(255, 255, 255, 0.2); border-top-color: white; border-radius: 50%; animation: spin 0.8s linear infinite; margin-right: 5px;"></div>
            Sending Message...
        `;

        setTimeout(() => {
            // Success alert simulation
            submitBtn.style.background = 'var(--accent-color)';
            submitBtn.innerHTML = `✔ Message Sent!`;

            // Display floating toast success
            showToastSuccess();

            // Reset Form after delay
            setTimeout(() => {
                form.reset();
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                submitBtn.innerHTML = originalBtnText;
            }, 3000);

        }, 1500);
    });
}

function showToastSuccess() {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--bg-sec);
        border: 1px solid var(--accent-color);
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.15);
        color: var(--text-primary);
        padding: 16px 24px;
        border-radius: 12px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: var(--font-heading);
        font-weight: 600;
        animation: toastIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    `;

    toast.innerHTML = `
        <div style="background: var(--accent-color); color: white; width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center;">✔</div>
        <div>
            <div style="font-size:0.9rem;">Thank you!</div>
            <div style="font-size:0.75rem; color: var(--text-secondary); font-weight:normal;">Message received successfully.</div>
        </div>
    `;

    document.body.appendChild(toast);

    // Fade out after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.4s ease forwards';
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}

// Add dynamic CSS animations for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes toastIn {
        from { opacity: 0; transform: translateY(50px) scale(0.9); }
        to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes toastOut {
        from { opacity: 1; transform: translateY(0) scale(1); }
        to { opacity: 0; transform: translateY(30px) scale(0.9); }
    }
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);


/* ==========================================================================
   Simulation Panel View Controller
   ========================================================================== */
window.addEventListener('load', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const demoContents = document.querySelectorAll('.demo-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');

            tabBtns.forEach(b => b.classList.remove('active'));
            demoContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
                
                // If switching to K-Means, resize / refresh the canvas drawing
                if (targetId === 'kmeansDemo' && typeof initKMeansSimulator === 'function') {
                    // Let the flex/grid layout complete rendering, then adjust size
                    setTimeout(() => {
                        const canvas = document.getElementById('kmeansCanvas');
                        if (canvas) {
                            const rect = canvas.getBoundingClientRect();
                            const dpr = window.devicePixelRatio || 1;
                            canvas.width = rect.width * dpr;
                            canvas.height = rect.height * dpr;
                            const ctx = canvas.getContext('2d');
                            ctx.scale(dpr, dpr);
                            if (typeof drawKMeans === 'function') {
                                drawKMeans();
                            }
                        }
                    }, 50);
                }
            }
        });
    });
});
