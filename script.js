document.addEventListener('DOMContentLoaded', () => {

    /* --- NAVBAR SCROLL & MOBILE MENU --- */
    const header = document.getElementById('header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    });

    // Close menu when link clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.querySelector('i').classList.add('fa-bars');
            mobileToggle.querySelector('i').classList.remove('fa-times');
        });
    });

    /* --- SCROLL REVEAL ANIMATIONS --- */
    const revealElements = document.querySelectorAll('.reveal');
    const chartBars = document.querySelectorAll('.bar.var-a');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the impact metrics section, trigger counters
                if (entry.target.querySelector('.counter')) {
                    startCounters(entry.target);
                    observer.unobserve(entry.target); // Only count once
                }
                
                // If it's the chart container, animate bars
                if (entry.target.querySelector('.css-chart')) {
                    animateChart();
                    observer.unobserve(entry.target);
                }
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- CHART ANIMATION --- */
    function animateChart() {
        chartBars.forEach(bar => {
            const parent = bar.closest('.bar-group');
            const targetHeight = parent.getAttribute('data-value') || 0;
            setTimeout(() => {
                bar.style.height = `${targetHeight}%`;
            }, 300); // slight delay for smooth effect
        });
    }

    /* --- NUMBER COUNTERS --- */
    function startCounters(container) {
        const counters = container.querySelectorAll('.counter');
        const speed = 200; // The lower the slower

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/,/g, '');
                
                // Lower inc to slow and higher to fast
                const inc = target / speed;

                if (count < target) {
                    // Add inc to count and output in counter
                    counter.innerText = Math.ceil(count + inc).toLocaleString();
                    // Call function every ms
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCount();
        });
    }

    /* --- BUSINESS ANALYST TABS --- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.ba-tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => {
                p.classList.remove('active');
                p.classList.add('hidden');
            });

            // Add active to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            targetPane.classList.remove('hidden');
            
            // Allow display swap before adding fade class to trigger animation
            setTimeout(() => {
                targetPane.classList.add('active');
            }, 10);
        });
    });

    /* --- TESTER DASHBOARD TOGGLE --- */
    const failToggle = document.getElementById('qa-fail-toggle');
    const passRows = document.querySelectorAll('.tc-row.pass');

    if (failToggle) {
        failToggle.addEventListener('change', (e) => {
            const showFailedOnly = e.target.checked;
            passRows.forEach(row => {
                if (showFailedOnly) {
                    row.style.display = 'none';
                } else {
                    row.style.display = ''; // revert to default table-row
                }
            });
        });
    }

    /* --- REQUIREMENT INTERACTION --- */
    const reqItems = document.querySelectorAll('.req-item');
    reqItems.forEach(item => {
        item.addEventListener('click', () => {
            const desc = item.querySelector('.hidden-details');
            if (desc) {
                // simple visual feedback
                item.style.backgroundColor = 'rgba(255,255,255,0.08)';
                setTimeout(() => {
                    item.style.backgroundColor = '';
                }, 300);
            }
        });
    });

    /* --- CUSTOMER SUCCESS INTERACTION --- */
    const clientCards = document.querySelectorAll('.client-card');
    clientCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove focus from others
            clientCards.forEach(c => c.classList.remove('focus-issue'));
            card.classList.add('focus-issue');
        });
    });

    /* --- TERMINAL FORM SUBMIT --- */
    const contactForm = document.getElementById('terminal-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Transmitting...';
            btn.style.opacity = '0.7';
            
            // Simulate network request
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Payload Sent';
                btn.style.background = 'var(--accent-cs)';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

});
