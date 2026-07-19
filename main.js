/* ============================================
   PORTFOLIO — MAIN JAVASCRIPT
   Aadila Asif | Software Engineering Student
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ── 1. Initialize Lucide Icons ──
    lucide.createIcons();


    // ── 2. Preloader ──
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add('done');
            }
            setTimeout(triggerHeroReveal, 300);
        }, 2000);
    });

    function triggerHeroReveal() {
        const heroElements = document.querySelectorAll('#hero .reveal, #hero .text-reveal');
        heroElements.forEach((el, i) => {
            setTimeout(() => el.classList.add('active'), i * 120);
        });
    }


    // ── 3. Scroll Reveal (Intersection Observer) ──
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Trigger skill bars inside the revealed element
                entry.target.querySelectorAll('.skill-bar').forEach(bar => {
                    bar.classList.add('go');
                });

                // Trigger stat counters inside the revealed element
                entry.target.querySelectorAll('.stat-num[data-target]').forEach(num => {
                    animateCounter(num);
                });
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal, .text-reveal').forEach(el => {
        if (!el.closest('#hero')) {
            revealObserver.observe(el);
        }
    });


    // ── 4. Number Counter Animation ──
    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased) + '+';

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }


    // ── 5. Navbar Scroll Effect ──
    const navbar = document.getElementById('navbar');

    function handleNavbar() {
        if (!navbar) return;

        if (window.scrollY > 80) {
            navbar.style.background = 'rgba(20, 20, 30, 0.85)';
            navbar.style.backdropFilter = 'blur(16px)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.06)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
            navbar.style.borderBottom = '1px solid transparent';
        }
    }


    // ── 6. Active Navigation Highlight ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightActiveNav() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }


    // ── 7. Combined Scroll Listener ──
    window.addEventListener('scroll', () => {
        handleNavbar();
        highlightActiveNav();
    }, { passive: true });

    handleNavbar();
    highlightActiveNav();


    // ── 8. Mobile Menu Toggle ──
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    let menuOpen = false;

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            menuOpen = !menuOpen;

            if (menuOpen) {
                mobileMenu.style.opacity = '1';
                mobileMenu.style.pointerEvents = 'auto';
                mobileMenu.setAttribute('aria-hidden', 'false');
                menuBtn.setAttribute('aria-expanded', 'true');
                menuIcon.setAttribute('data-lucide', 'x');
                document.body.style.overflow = 'hidden';
            } else {
                closeMobileMenu();
            }

            lucide.createIcons();
        });

        const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    function closeMobileMenu() {
        menuOpen = false;
        if (mobileMenu) {
            mobileMenu.style.opacity = '0';
            mobileMenu.style.pointerEvents = 'none';
            mobileMenu.setAttribute('aria-hidden', 'true');
        }
        if (menuBtn) {
            menuBtn.setAttribute('aria-expanded', 'false');
        }
        if (menuIcon) {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        document.body.style.overflow = '';
        lucide.createIcons();
    }


    // ── 9. Smooth Scroll ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // ── 10. Contact Form ──
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const formError = document.getElementById('form-error');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Basic validation check
            const emailInput = contactForm.querySelector('input[type="email"]');
            const isValid = contactForm.checkValidity();

            if (!isValid) {
                if (formError) {
                    formError.classList.remove('hidden');
                    setTimeout(() => formError.classList.add('hidden'), 4000);
                }
                return;
            }

            // If valid, show success (replace this with actual API call like Web3Forms in the future)
            if (formSuccess) {
                formError.classList.add('hidden'); // Hide error if it was visible
                formSuccess.classList.remove('hidden');
                setTimeout(() => formSuccess.classList.add('hidden'), 5000);
            }

            contactForm.reset();
        });
    }


    // ── 11. Project Tab Filtering (Modernized) ──
    const projTabs = document.querySelectorAll('.proj-tab');
    const projItems = document.querySelectorAll('.project-item');

    projTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.filter;

            // Update active tab state and ARIA
            projTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            // Close any open project details before filtering
            document.querySelectorAll('.project-details').forEach(d => d.classList.remove('open'));
            document.querySelectorAll('.project-trigger').forEach(t => {
                t.classList.remove('active-trigger');
                t.setAttribute('aria-expanded', 'false');
            });

            // Filter items
            projItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden-by-filter');
                } else {
                    item.classList.add('hidden-by-filter');
                }
            });
        });
    });


    // ── 12. Project Accordion (Modernized) ──
    document.querySelectorAll('.project-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const details = trigger.nextElementSibling;
            const isOpen = details.classList.contains('open');

            // Close all other open details
            document.querySelectorAll('.project-details').forEach(d => d.classList.remove('open'));
            document.querySelectorAll('.project-trigger').forEach(t => {
                t.classList.remove('active-trigger');
                t.setAttribute('aria-expanded', 'false');
            });

            // Open clicked if it wasn't already open
            if (!isOpen) {
                details.classList.add('open');
                trigger.classList.add('active-trigger');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

});