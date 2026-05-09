/**
 * EduLearn - Contact Page JavaScript
 * Handles contact form validation and FAQ accordion
 */

document.addEventListener('DOMContentLoaded', function() {
    // ================================
    // Contact Form Validation
    // ================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    
    if (contactForm) {
        // Real-time validation
        const nameInput = document.getElementById('contactName');
        const emailInput = document.getElementById('contactEmail');
        const subjectInput = document.getElementById('contactSubject');
        const messageInput = document.getElementById('contactMessage');
        
        nameInput.addEventListener('input', validateName);
        nameInput.addEventListener('blur', validateName);
        emailInput.addEventListener('input', validateContactEmail);
        emailInput.addEventListener('blur', validateContactEmail);
        subjectInput.addEventListener('change', validateSubject);
        messageInput.addEventListener('input', validateMessage);
        messageInput.addEventListener('blur', validateMessage);
        
        // Form submission
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const isNameValid = validateName();
            const isEmailValid = validateContactEmail();
            const isSubjectValid = validateSubject();
            const isMessageValid = validateMessage();
            
            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                handleSubmit();
            }
        });
    }
    
    // Validate name
    function validateName() {
        const name = document.getElementById('contactName').value.trim();
        const error = document.getElementById('nameError');
        const input = document.getElementById('contactName');
        
        input.classList.remove('error');
        error.textContent = '';
        
        if (name === '') {
            showError(input, error, 'Name is required');
            return false;
        }
        
        if (name.length < 2) {
            showError(input, error, 'Name must be at least 2 characters');
            return false;
        }
        
        return true;
    }
    
    // Validate email
    function validateContactEmail() {
        const email = document.getElementById('contactEmail').value.trim();
        const error = document.getElementById('contactEmailError');
        const input = document.getElementById('contactEmail');
        
        input.classList.remove('error');
        error.textContent = '';
        
        if (email === '') {
            showError(input, error, 'Email is required');
            return false;
        }
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showError(input, error, 'Please enter a valid email address');
            return false;
        }
        
        return true;
    }
    
    // Validate subject
    function validateSubject() {
        const subject = document.getElementById('contactSubject').value;
        const error = document.getElementById('subjectError');
        const input = document.getElementById('contactSubject');
        
        input.classList.remove('error');
        error.textContent = '';
        
        if (subject === '') {
            showError(input, error, 'Please select a subject');
            return false;
        }
        
        return true;
    }
    
    // Validate message
    function validateMessage() {
        const message = document.getElementById('contactMessage').value.trim();
        const error = document.getElementById('messageError');
        const input = document.getElementById('contactMessage');
        
        input.classList.remove('error');
        error.textContent = '';
        
        if (message === '') {
            showError(input, error, 'Message is required');
            return false;
        }
        
        if (message.length < 10) {
            showError(input, error, 'Message must be at least 10 characters');
            return false;
        }
        
        return true;
    }
    
    // Show error
    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
    }
    
    // Handle submit
    function handleSubmit() {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(function() {
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
            
            // Show success message
            const successMessage = document.getElementById('formSuccess');
            successMessage.style.display = 'block';
            
            // Reset form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                successMessage.style.display = 'none';
            }, 5000);
        }, 1500);
    }
    
    // ================================
    // FAQ Accordion
    // ================================
    function initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all items
                faqItems.forEach(i => {
                    i.classList.remove('active');
                });
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }
    
    // ================================
    // Info Items Animation
    // ================================
    function initInfoAnimation() {
        const infoItems = document.querySelectorAll('.info-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, index * 150);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        infoItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = 'all 0.5s ease';
            observer.observe(item);
        });
    }
    
    // ================================
    // Initialize
    // ================================
    initFAQ();
    initInfoAnimation();
});
