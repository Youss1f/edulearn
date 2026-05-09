/**
 * EduLearn - Home Page JavaScript
 * Handles home page specific functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // ================================
    // Popular Courses Data
    // ================================
    const popularCourses = [
        {
            id: 1,
            title: 'Complete Web Development Bootcamp',
            category: 'programming',
            emoji: '💻',
            rating: '4.9',
            students: '12.5k',
            price: '$89.99'
        },
        {
            id: 2,
            title: 'UI/UX Design Masterclass',
            category: 'design',
            emoji: '🎨',
            rating: '4.8',
            students: '8.2k',
            price: '$79.99'
        },
        {
            id: 3,
            title: 'Data Science with Python',
            category: 'data',
            emoji: '📊',
            rating: '4.9',
            students: '15.1k',
            price: '$99.99'
        },
        {
            id: 4,
            title: 'Digital Marketing Strategy',
            category: 'marketing',
            emoji: '📱',
            rating: '4.7',
            students: '6.8k',
            price: '$69.99'
        },
        {
            id: 5,
            title: 'Business Leadership',
            category: 'business',
            emoji: '💼',
            rating: '4.8',
            students: '5.4k',
            price: '$89.99'
        },
        {
            id: 6,
            title: 'React.js Advanced Patterns',
            category: 'programming',
            emoji: '⚛️',
            rating: '4.9',
            students: '9.3k',
            price: '$94.99'
        }
    ];
    
    // ================================
    // Render Popular Courses
    // ================================
    function renderPopularCourses() {
        const container = document.getElementById('popularCourses');
        if (!container) return;
        
        container.innerHTML = popularCourses.map(course => `
            <div class="course-card">
                <div class="course-image">${course.emoji}</div>
                <div class="course-content">
                    <span class="course-category">${course.category}</span>
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-meta">
                        <span class="course-rating">⭐ ${course.rating}</span>
                        <span class="course-students">👥 ${course.students}</span>
                        <span class="course-price">${course.price}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // ================================
    // Animated Counter
    // ================================
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };
            
            // Use IntersectionObserver to start animation when visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(counter);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(counter);
        });
    }
    
    // ================================
    // Testimonials Slider
    // ================================
    function initTestimonialsSlider() {
        const slides = document.querySelectorAll('.testimonial-card');
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        let currentSlide = 0;
        let autoSlideInterval;
        
        if (!slides.length || !prevBtn || !nextBtn) return;
        
        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                if (i === index) {
                    slide.classList.add('active');
                }
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }
        
        function startAutoSlide() {
            autoSlideInterval = setInterval(nextSlide, 5000);
        }
        
        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }
        
        // Event listeners
        nextBtn.addEventListener('click', function() {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        });
        
        prevBtn.addEventListener('click', function() {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        });
        
        // Start auto-slide
        startAutoSlide();
    }
    
    // ================================
    // Initialize
    // ================================
    renderPopularCourses();
    animateCounters();
    initTestimonialsSlider();
});
