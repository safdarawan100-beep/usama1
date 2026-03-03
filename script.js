document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger immediately on load

    // 2. Parallax Effect logic
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        
        parallaxElements.forEach(el => {
            // slightly move background image position depending on scroll
            const speed = 0.4;
            el.style.backgroundPositionY = `${scrollY * speed}px`;
        });
    });

    // 3. News & Events Dynamic Slider
    const sliderTrack = document.getElementById('sliderTrack');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (sliderTrack && slides.length > 0) {
        let currentScroll = 0;
        // Basic approximate width
        const slideWidth = 380; // 350px width + 30px gap

        nextBtn.addEventListener('click', () => {
            const maxScroll = (slides.length - 1) * slideWidth;
            if (Math.abs(currentScroll) < maxScroll) {
                currentScroll -= slideWidth;
                sliderTrack.style.transform = `translateX(${currentScroll}px)`;
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentScroll < 0) {
                currentScroll += slideWidth;
                sliderTrack.style.transform = `translateX(${currentScroll}px)`;
            }
        });
    }

    // 4. Form Interactions (Prevent redirect, show success animation)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Success state
            btn.innerHTML = 'Success! <i class="fas fa-check"></i>';
            btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                form.reset();
                // If it's the login form and using placeholders
                const labels = form.querySelectorAll('label');
                labels.forEach(l => l.style.top = '50%'); // reset label positioning if we were using custom CSS hacks
            }, 3000);
        });
    });

    // 5. Ambient Particles background generation
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for(let i=0; i<30; i++) {
            const dot = document.createElement('div');
            dot.style.position = 'absolute';
            dot.style.width = Math.random() * 4 + 1 + 'px';
            dot.style.height = dot.style.width;
            dot.style.background = 'rgba(255, 255, 255, 0.4)';
            dot.style.borderRadius = '50%';
            dot.style.top = Math.random() * 100 + 'vh';
            dot.style.left = Math.random() * 100 + 'vw';
            dot.style.animation = `floating ${Math.random() * 5 + 5}s ease-in-out infinite`;
            dot.style.animationDelay = `${Math.random() * 5}s`;
            particlesContainer.appendChild(dot);
        }
    }
});
