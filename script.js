// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Scroll animation observer
    const scrollAnimationObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                // Add animation class when element enters viewport
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        },
        {
            threshold: 0.30,  // Trigger when 15% of the element is visible
            rootMargin: '0px 0px -50px 0px'  // Slight offset to trigger earlier
        }
    );

    // Observe all sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        scrollAnimationObserver.observe(section);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav ul li a, footer ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Optional: Add active class to nav link
            document.querySelectorAll('nav ul li a').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Intersection Observer for scroll-based active navigation links
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.7 // Highlight when 70% of the section is visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${entry.target.id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Set initial active link (e.g., for the home section)
    if (document.querySelector('section#home')) {
        document.querySelector('nav ul li a[href="#home"]').classList.add('active');
    }

    // Dynamic tech icon positioning (for a more orbital feel, if desired)
    // This is more complex than simple CSS animation and might be overkill for exact replication.
    // The CSS animation in style.css for tech-icons is a simpler approach for the image provided.
    // If a truly orbiting effect is desired, more JS would be needed.

    // Project filtering (if you want to implement dynamic filtering)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.textContent.toLowerCase(); // "web application" or "mobile application"

            projectCards.forEach(card => {
                // You would need to add data attributes to your project cards
                // e.g., <div class="project-card" data-category="web application">
                // For now, based on the image, we assume all shown are "web application"
                // This part would need actual data attributes on your HTML to work correctly.
                // For a static site replicating the image, this might not be strictly necessary
                // unless you plan to add more diverse projects later.
                card.style.display = 'flex'; // Show all for now, as the image shows only web apps
            });
        });
    });

    // Contact form submission is now handled by FormSubmit
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function() {
            // Add loading state to button
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
        });
    }

    // Auto-trigger skill animations when skills section enters viewport
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // add animate class to whole skills container
                    skillsSection.classList.add('animate');
                    // also add animate class to each skill-level for safety
                    document.querySelectorAll('.skill-level').forEach(el => el.classList.add('animate'));
                    // we only need the animation once
                    skillsObserver.unobserve(skillsSection);
                }
            });
        }, { threshold: 0.25 });

        skillsObserver.observe(skillsSection);
    }
});

// Project carousel controls
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.project-carousel');
    const btnPrev = document.querySelector('.carousel-btn.prev');
    const btnNext = document.querySelector('.carousel-btn.next');

    if (!carousel || !btnPrev || !btnNext) return;

    // amount to scroll per click (one card width plus gap)
    const getScrollAmount = () => {
        const card = carousel.querySelector('.project-card');
        if (!card) return carousel.clientWidth * 0.8;
        const style = window.getComputedStyle(card);
        const gap = parseFloat(getComputedStyle(carousel).gap) || 16;
        return Math.round(card.getBoundingClientRect().width + gap);
    };

    const updateButtons = () => {
        btnPrev.disabled = carousel.scrollLeft <= 0;
        btnNext.disabled = Math.ceil(carousel.scrollLeft + carousel.clientWidth) >= carousel.scrollWidth;
        btnPrev.style.opacity = btnPrev.disabled ? '0.5' : '1';
        btnNext.style.opacity = btnNext.disabled ? '0.5' : '1';
    };

    btnPrev.addEventListener('click', () => {
        carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    btnNext.addEventListener('click', () => {
        carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });

    // Update buttons during/after scroll
    let raf;
    carousel.addEventListener('scroll', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(updateButtons);
    });

    // keyboard support
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); btnNext.click(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); btnPrev.click(); }
    });

    // initial state
    updateButtons();

    // Resize observer to update on window changes
    window.addEventListener('resize', updateButtons);
});