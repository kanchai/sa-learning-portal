/* ================================================
   SOLUTION ARCHITECT LEARNING PORTAL - APP.JS
   Interactive behaviors, scroll animations, navigation
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // === Loading Screen ===
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1200);

    // === Navigation ===
    const nav = document.getElementById('main-nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const allNavLinks = document.querySelectorAll('.nav-link');

    // Scroll effect on nav
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // Mobile nav toggle
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
        rootMargin: '-80px 0px -50% 0px'
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                allNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => navObserver.observe(section));

    // Close mobile nav on link click
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });

    // === Architecture Layer Expand/Collapse ===
    const archLayers = document.querySelectorAll('.arch-layer');
    archLayers.forEach(layer => {
        const header = layer.querySelector('.layer-header');
        header.addEventListener('click', () => {
            const wasExpanded = layer.classList.contains('expanded');
            // Collapse all first for cleaner UX (optional — remove for multi-expand)
            // archLayers.forEach(l => l.classList.remove('expanded'));
            if (!wasExpanded) {
                layer.classList.add('expanded');
            } else {
                layer.classList.remove('expanded');
            }
        });
    });

    // === Project Type Tabs ===
    const projectTabs = document.querySelectorAll('.project-tab');
    const projectContents = document.querySelectorAll('.project-content');

    projectTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const projectId = tab.getAttribute('data-project');

            // Update active tab
            projectTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Show corresponding content
            projectContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `project-${projectId}`) {
                    content.classList.add('active');
                }
            });
        });
    });

    // === Middleware Expand/Collapse ===
    const mwCategories = document.querySelectorAll('.mw-category');
    mwCategories.forEach(category => {
        const header = category.querySelector('.mw-header');
        header.addEventListener('click', () => {
            category.classList.toggle('expanded');
        });
    });

    // === Scroll Animations ===
    const animatedElements = document.querySelectorAll(
        '.arch-layer, .cc-card, .strategy-card, .pillar-card, .scenario-card, ' +
        '.decision-card, .network-card, .mw-category, .roadmap-phase, .cert-card'
    );

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 50);
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    });

    animatedElements.forEach(el => scrollObserver.observe(el));

    // === Smooth Scroll for CTA ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // === Learning Path Checkbox Persistence ===
    const checkboxes = document.querySelectorAll('.topic-item input[type="checkbox"]');
    
    // Load saved state
    checkboxes.forEach(checkbox => {
        const saved = localStorage.getItem(`sa-portal-${checkbox.id}`);
        if (saved === 'true') {
            checkbox.checked = true;
        }
    });

    // Save on change
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            localStorage.setItem(`sa-portal-${checkbox.id}`, checkbox.checked);
            updateProgress();
        });
    });

    // Progress tracking
    function updateProgress() {
        const total = checkboxes.length;
        const checked = document.querySelectorAll('.topic-item input[type="checkbox"]:checked').length;
        const percentage = Math.round((checked / total) * 100);
        
        // Update progress display if exists
        const progressDisplay = document.getElementById('progress-display');
        if (progressDisplay) {
            progressDisplay.textContent = `${percentage}% completed (${checked}/${total})`;
        }
    }

    updateProgress();

    // === Auto-expand first architecture layer for onboarding ===
    setTimeout(() => {
        const firstLayer = document.querySelector('.arch-layer[data-layer="gateway"]');
        if (firstLayer && window.scrollY < 200) {
            // Don't auto-expand, let user explore
        }
    }, 2000);

    // === Keyboard navigation for accessibility ===
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navLinks.classList.remove('open');
        }
    });

    // === Console Easter Egg ===
    console.log(
        '%c🏗️ Solution Architect Learning Portal',
        'font-size: 18px; font-weight: bold; color: #6c5ce7;'
    );
    console.log(
        '%cBuilt for Minas — From Java Dev to Full-stack SA 🚀',
        'font-size: 12px; color: #a29bfe;'
    );
});
