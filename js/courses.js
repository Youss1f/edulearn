/**
 * EduLearn - Courses Page JavaScript
 * Handles courses filtering, search, pagination, and modal
 */

document.addEventListener('DOMContentLoaded', function() {
    // ================================
    // Courses Data
    // ================================
    const allCourses = [
        {
            id: 1,
            title: 'Complete Web Development Bootcamp',
            category: 'programming',
            emoji: '💻',
            description: 'Learn HTML, CSS, JavaScript, Node.js, and more in this comprehensive bootcamp.',
            rating: '4.9',
            students: '12.5k',
            price: '$89.99',
            instructor: 'James Wilson',
            duration: '40 hours',
            lessons: 120,
            features: ['HTML5 & CSS3', 'JavaScript ES6+', 'Node.js & Express', 'Database Design', 'Deployment']
        },
        {
            id: 2,
            title: 'UI/UX Design Masterclass',
            category: 'design',
            emoji: '🎨',
            description: 'Master the art of user interface and user experience design.',
            rating: '4.8',
            students: '8.2k',
            price: '$79.99',
            instructor: 'Sophie Liu',
            duration: '35 hours',
            lessons: 95,
            features: ['Design Principles', 'Figma Mastery', 'Prototyping', 'User Research', 'Design Systems']
        },
        {
            id: 3,
            title: 'Data Science with Python',
            category: 'data',
            emoji: '📊',
            description: 'Become a data scientist with Python, pandas, and machine learning.',
            rating: '4.9',
            students: '15.1k',
            price: '$99.99',
            instructor: 'Michael Chen',
            duration: '50 hours',
            lessons: 150,
            features: ['Python Fundamentals', 'Pandas & NumPy', 'Machine Learning', 'Data Visualization', 'Real Projects']
        },
        {
            id: 4,
            title: 'Digital Marketing Strategy',
            category: 'marketing',
            emoji: '📱',
            description: 'Learn to create and execute successful digital marketing campaigns.',
            rating: '4.7',
            students: '6.8k',
            price: '$69.99',
            instructor: 'Sarah Johnson',
            duration: '25 hours',
            lessons: 70,
            features: ['SEO Fundamentals', 'Social Media Marketing', 'Email Marketing', 'Analytics', 'Content Strategy']
        },
        {
            id: 5,
            title: 'Business Leadership',
            category: 'business',
            emoji: '💼',
            description: 'Develop essential leadership skills for the modern workplace.',
            rating: '4.8',
            students: '5.4k',
            price: '$89.99',
            instructor: 'Alex Thompson',
            duration: '30 hours',
            lessons: 85,
            features: ['Leadership Styles', 'Team Management', 'Strategic Planning', 'Communication', 'Decision Making']
        },
        {
            id: 6,
            title: 'React.js Advanced Patterns',
            category: 'programming',
            emoji: '⚛️',
            description: 'Master advanced React patterns and build scalable applications.',
            rating: '4.9',
            students: '9.3k',
            price: '$94.99',
            instructor: 'David Kim',
            duration: '35 hours',
            lessons: 100,
            features: ['Hooks Deep Dive', 'Context API', 'Performance Optimization', 'Testing', 'State Management']
        },
        {
            id: 7,
            title: 'Graphic Design Fundamentals',
            category: 'design',
            emoji: '🖌️',
            description: 'Learn the basics of graphic design with industry-standard tools.',
            rating: '4.7',
            students: '7.1k',
            price: '$59.99',
            instructor: 'Sophie Liu',
            duration: '28 hours',
            lessons: 80,
            features: ['Color Theory', 'Typography', 'Layout Design', 'Adobe Creative Suite', 'Portfolio Building']
        },
        {
            id: 8,
            title: 'Machine Learning A-Z',
            category: 'data',
            emoji: '🤖',
            description: 'Comprehensive machine learning course from basics to advanced.',
            rating: '4.9',
            students: '18.5k',
            price: '$109.99',
            instructor: 'Michael Chen',
            duration: '55 hours',
            lessons: 165,
            features: ['Supervised Learning', 'Unsupervised Learning', 'Neural Networks', 'Deep Learning', 'Model Deployment']
        },
        {
            id: 9,
            title: 'Content Marketing Mastery',
            category: 'marketing',
            emoji: '✍️',
            description: 'Create compelling content that drives engagement and conversions.',
            rating: '4.6',
            students: '4.2k',
            price: '$64.99',
            instructor: 'Sarah Johnson',
            duration: '22 hours',
            lessons: 65,
            features: ['Content Strategy', 'Copywriting', 'SEO Content', 'Social Media Content', 'Analytics']
        },
        {
            id: 10,
            title: 'Financial Analysis',
            category: 'business',
            emoji: '📈',
            description: 'Master financial analysis and make data-driven business decisions.',
            rating: '4.8',
            students: '3.8k',
            price: '$84.99',
            instructor: 'Alex Thompson',
            duration: '32 hours',
            lessons: 90,
            features: ['Financial Statements', 'Ratio Analysis', 'Valuation', 'Forecasting', 'Excel Modeling']
        },
        {
            id: 11,
            title: 'Python for Beginners',
            category: 'programming',
            emoji: '🐍',
            description: 'Start your programming journey with Python from scratch.',
            rating: '4.8',
            students: '22.3k',
            price: '$49.99',
            instructor: 'James Wilson',
            duration: '25 hours',
            lessons: 75,
            features: ['Python Basics', 'Data Types', 'Control Flow', 'Functions', 'File Handling']
        },
        {
            id: 12,
            title: 'Brand Identity Design',
            category: 'design',
            emoji: '🎯',
            description: 'Create memorable brand identities and visual systems.',
            rating: '4.7',
            students: '5.1k',
            price: '$74.99',
            instructor: 'Sophie Liu',
            duration: '30 hours',
            lessons: 85,
            features: ['Brand Strategy', 'Logo Design', 'Color Systems', 'Typography Systems', 'Brand Guidelines']
        }
    ];
    
    // ================================
    // State
    // ================================
    let currentCategory = 'all';
    let currentPage = 1;
    let searchQuery = '';
    const itemsPerPage = 6;
    
    // ================================
    // Render Courses
    // ================================
    function renderCourses() {
        const container = document.getElementById('coursesGrid');
        if (!container) return;
        
        // Filter courses
        let filteredCourses = allCourses.filter(course => {
            const matchesCategory = currentCategory === 'all' || course.category === currentCategory;
            const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  course.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        
        // Pagination
        const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const paginatedCourses = filteredCourses.slice(startIndex, startIndex + itemsPerPage);
        
        // Render
        if (paginatedCourses.length === 0) {
            container.innerHTML = '<div class="no-results">No courses found matching your criteria.</div>';
        } else {
            container.innerHTML = paginatedCourses.map(course => `
                <div class="course-card" data-course-id="${course.id}">
                    <div class="course-image">${course.emoji}</div>
                    <div class="course-content">
                        <span class="course-category">${course.category}</span>
                        <h3 class="course-title">${course.title}</h3>
                        <p class="course-description">${course.description}</p>
                        <div class="course-instructor">
                            <span class="instructor-avatar">👤</span>
                            <span>${course.instructor}</span>
                        </div>
                        <div class="course-meta">
                            <span class="course-rating">⭐ ${course.rating}</span>
                            <span class="course-students">👥 ${course.students}</span>
                            <span class="course-price">${course.price}</span>
                        </div>
                    </div>
                </div>
            `).join('');
            
            // Add click events
            document.querySelectorAll('.course-card').forEach(card => {
                card.addEventListener('click', function() {
                    const courseId = parseInt(this.getAttribute('data-course-id'));
                    openModal(courseId);
                });
            });
        }
        
        // Render pagination
        renderPagination(totalPages);
    }
    
    // ================================
    // Render Pagination
    // ================================
    function renderPagination(totalPages) {
        const container = document.getElementById('pagination');
        if (!container) return;
        
        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }
        
        let html = '';
        
        // Previous button
        html += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="prev">❮</button>`;
        
        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
        
        // Next button
        html += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="next">❯</button>`;
        
        container.innerHTML = html;
        
        // Add event listeners
        container.querySelectorAll('.page-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const page = this.getAttribute('data-page');
                
                if (page === 'prev') {
                    if (currentPage > 1) {
                        currentPage--;
                        renderCourses();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                } else if (page === 'next') {
                    if (currentPage < totalPages) {
                        currentPage++;
                        renderCourses();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                } else {
                    currentPage = parseInt(page);
                    renderCourses();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    }
    
    // ================================
    // Category Filters
    // ================================
    function initCategoryFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked
                this.classList.add('active');
                
                // Update state
                currentCategory = this.getAttribute('data-category');
                currentPage = 1;
                
                // Re-render
                renderCourses();
            });
        });
    }
    
    // ================================
    // Search
    // ================================
    function initSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                searchQuery = this.value.trim();
                currentPage = 1;
                renderCourses();
            });
        }
        
        if (searchBtn) {
            searchBtn.addEventListener('click', function() {
                searchQuery = searchInput.value.trim();
                currentPage = 1;
                renderCourses();
            });
        }
    }
    
    // ================================
    // Modal
    // ================================
    function openModal(courseId) {
        const course = allCourses.find(c => c.id === courseId);
        if (!course) return;
        
        const modal = document.getElementById('courseModal');
        const modalBody = document.getElementById('modalBody');
        
        modalBody.innerHTML = `
            <div class="modal-course-image">${course.emoji}</div>
            <span class="course-category">${course.category}</span>
            <h2 class="modal-course-title">${course.title}</h2>
            <div class="modal-course-meta">
                <span>⭐ ${course.rating} Rating</span>
                <span>👥 ${course.students} Students</span>
                <span>⏱️ ${course.duration}</span>
                <span>📚 ${course.lessons} Lessons</span>
            </div>
            <p class="modal-course-description">${course.description}</p>
            <div class="modal-course-features">
                <h4>What you'll learn:</h4>
                <ul>
                    ${course.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            <div class="modal-course-price">${course.price}</div>
            <button class="btn-enroll" id="enrollBtn">Enroll Now</button>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Enroll button
        const enrollBtn = document.getElementById('enrollBtn');
        if (enrollBtn) {
            enrollBtn.addEventListener('click', function() {
                alert(`🎉 You have successfully enrolled in "${course.title}"!`);
                closeModal();
            });
        }
    }
    
    function closeModal() {
        const modal = document.getElementById('courseModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Close modal events
    const modalClose = document.getElementById('modalClose');
    const modal = document.getElementById('courseModal');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }
    
    // ================================
    // Initialize
    // ================================
    renderCourses();
    initCategoryFilters();
    initSearch();
});
