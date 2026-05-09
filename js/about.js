/**
 * EduLearn - About Page JavaScript
 * Handles about page specific functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // ================================
    // Timeline Animation
    // ================================
    function initTimelineAnimation() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, index * 200);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            item.style.transition = 'all 0.6s ease';
            observer.observe(item);
        });
    }
    
    // ================================
    // Team Cards Hover Effect
    // ================================
    function initTeamCards() {
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                const avatar = this.querySelector('.team-avatar');
                if (avatar) {
                    avatar.style.transform = 'scale(1.2) rotate(5deg)';
                    avatar.style.transition = 'all 0.3s ease';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                const avatar = this.querySelector('.team-avatar');
                if (avatar) {
                    avatar.style.transform = 'scale(1) rotate(0)';
                }
            });
        });
    }
    
    // ================================
    // Value Cards Animation
    // ================================
    function initValueCards() {
        const valueCards = document.querySelectorAll('.value-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 150);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        valueCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            observer.observe(card);
        });
    }
    
    // ================================
    // Initialize
    // ================================
    initTimelineAnimation();
    initTeamCards();
    initValueCards();
});
