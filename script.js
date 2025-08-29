// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Smooth scroll to target
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Button hover effects
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Stats counter animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const targetNumber = parseInt(stat.textContent);
        let currentNumber = 0;
        const increment = targetNumber / 50;
        
        const updateNumber = () => {
            currentNumber += increment;
            if (currentNumber < targetNumber) {
                stat.textContent = Math.floor(currentNumber) + '+';
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = targetNumber + '+';
            }
        };
        
        updateNumber();
    });
}

// Intersection Observer for stats animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
});

// Observe stats section
const statsSection = document.querySelector('.stats');
if (statsSection) {
    observer.observe(statsSection);
}

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'white';
        navbar.style.backdropFilter = 'none';
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Course navigation functionality
let currentSlide = 0;
const courses = document.querySelectorAll('.course-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.nav-btn.prev');
const nextBtn = document.querySelector('.nav-btn.next');

function updateSlide(index) {
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    currentSlide = index;
}

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updateSlide(index);
    });
});

// Arrow navigation
prevBtn.addEventListener('click', () => {
    currentSlide = currentSlide > 0 ? currentSlide - 1 : dots.length - 1;
    updateSlide(currentSlide);
});

nextBtn.addEventListener('click', () => {
    currentSlide = currentSlide < dots.length - 1 ? currentSlide + 1 : 0;
    updateSlide(currentSlide);
});

// Add click handlers for CTA buttons
document.querySelector('.cta-button').addEventListener('click', () => {
    alert('Fitur pendaftaran akan segera tersedia!');
});

document.querySelector('.start-button').addEventListener('click', () => {
    alert('Memulai perjalanan coding Anda!');
});

// Testimonial arrow click handler
document.querySelector('.testimonial-arrow').addEventListener('click', () => {
    alert('Melihat testimonial lengkap dari Sarah Caroline!');
});