document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            hamburger.textContent = navLinks.classList.contains('nav-active') ? '✕' : '☰';
        });
    }

    // --- Typing Animation (Hero) ---
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const textArray = ["A Passionate Web Developer", "Building the Future with Code", "Learning AI & Business Systems"];
        let typeIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = textArray[typeIndex];

            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(type, 2000); // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                typeIndex = (typeIndex + 1) % textArray.length;
                setTimeout(type, 500); // Pause before next
            } else {
                const speed = isDeleting ? 50 : 100;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Trigger Skill Bars if visible
                if (entry.target.classList.contains('progress')) {
                    const width = entry.target.getAttribute('data-width');
                    entry.target.style.width = width;
                }
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // Skill bars specific observation
    const skillBars = document.querySelectorAll('.progress');
    skillBars.forEach(bar => observer.observe(bar));

    // --- Counter Animation ---
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statsSection = entry.target;
                const counters = statsSection.querySelectorAll('.counter');

                // Check if this specific section has already been animated
                if (statsSection.getAttribute('data-animated') === 'true') return;

                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // Total animation time
                    const increment = target / (duration / 30); // Calculate increment based on time

                    let current = 0;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            setTimeout(updateCounter, 30);
                        } else {
                            counter.innerText = target + (counter.innerText.includes('+') ? '+' : ''); // Restore + if needed, though usually fixed in HTML
                        }
                    };
                    updateCounter();
                });

                statsSection.setAttribute('data-animated', 'true');
                observer.unobserve(statsSection);
            }
        });
    });

    const statsSections = document.querySelectorAll('.stats');
    statsSections.forEach(section => counterObserver.observe(section));
});
