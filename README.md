# 📚 EduLearn - Online Learning Platform

## 🎯 Project Overview

**EduLearn** is a fully responsive E-Learning website built entirely with native HTML, CSS, and JavaScript. This project demonstrates modern web development practices including DOM manipulation, event handling, form validation, responsive design, and interactive user interfaces.

---

## 🏗️ Project Structure

```
edulearn/
│
├── index.html          # Login Page (Entry Point)
├── home.html           # Home Page
├── courses.html        # Courses Page
├── about.html          # About Us Page
├── contact.html        # Contact Us Page
│
├── css/
│   ├── style.css       # Global Styles & Responsive Design
│   ├── login.css       # Login Page Styles
│   ├── home.css        # Home Page Styles
│   ├── courses.css     # Courses Page Styles
│   ├── about.css       # About Page Styles
│   └── contact.css     # Contact Page Styles
│
├── js/
│   ├── main.js         # Shared JavaScript (Auth, Clock, Mobile Nav)
│   ├── login.js        # Login Validation & Authentication
│   ├── home.js         # Home Page Features (Counters, Slider)
│   ├── courses.js      # Courses Filtering, Search & Modal
│   ├── about.js        # About Page Animations
│   └── contact.js      # Contact Form & FAQ Accordion
│
└── README.md           # Project Documentation
```

---

## 📄 Pages (5+ Pages)

| # | Page | Description |
|---|------|-------------|
| 1 | **Login** (`index.html`) | Secure login form with validation |
| 2 | **Home** (`home.html`) | Landing page with stats, features, courses, testimonials |
| 3 | **Courses** (`courses.html`) | Course catalog with filtering, search, and pagination |
| 4 | **About** (`about.html`) | Company mission, team members, timeline |
| 5 | **Contact** (`contact.html`) | Contact form, FAQ, and company info |

---

## 👥 Team Members (Max 5)

| Name | Role |
|------|------|
| Alex Thompson | Founder & CEO |
| Maria Garcia | Head of Content |
| James Wilson | Lead Instructor |
| Sophie Liu | UX Designer |
| David Kim | Tech Lead |

---

## 🔐 Login Page Features

### Validation Form
- ✅ **Email Validation**: Checks for valid email format using regex
- ✅ **Password Validation**: Minimum 6 characters required
- ✅ **Real-time Validation**: Validates on input and blur events
- ✅ **Error Messages**: Clear inline error messages
- ✅ **Loading State**: Shows loader during "authentication"
- ✅ **Remember Me**: Option to persist login with localStorage
- ✅ **Password Toggle**: Show/hide password functionality

### Demo Credentials
```
Email: student@edulearn.com
Password: password123
```

---

## 📱 Responsive Design

The website is fully responsive and supports:

| Device | Breakpoint | Description |
|--------|-----------|-------------|
| **Mobile** | 480px | Single column layout, hamburger menu |
| **Tablet** | 768px | Two column grids, adjusted spacing |
| **Laptop/Desktop** | 1024px+ | Full layout with all features |

### Responsive Features:
- 📱 **Mobile Navigation**: Hamburger menu with smooth toggle animation
- 📐 **Flexible Grid System**: CSS Grid with responsive columns
- 🖼️ **Adaptive Images**: Images scale proportionally
- 📝 **Responsive Typography**: Font sizes adjust to screen size
- 🎯 **Touch-Friendly**: Buttons and links optimized for touch

---

## ⚡ JavaScript Concepts

### 1. DOM Manipulation
```javascript
// Element selection
const element = document.getElementById('elementId');
const elements = document.querySelectorAll('.className');

// Content manipulation
element.innerHTML = 'New content';
element.textContent = 'Text content';
element.classList.add('active');
element.classList.remove('hidden');
element.setAttribute('data-id', '123');
```

### 2. Event Listeners (`addEventListener`)
```javascript
// Click events
button.addEventListener('click', function(event) {
    event.preventDefault();
    // Handle click
});

// Input events (real-time validation)
input.addEventListener('input', validateInput);
input.addEventListener('blur', validateInput);

// Scroll events
window.addEventListener('scroll', handleScroll);

// Keydown events
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});
```

### 3. Clock Feature
```javascript
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000); // Updates every second
```

### 4. Form Validation
```javascript
function validateEmail() {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailPattern.test(email)) {
        showError(emailInput, 'Please enter a valid email');
        return false;
    }
    return true;
}
```

### 5. Intersection Observer (Scroll Animations)
```javascript
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });
```

### 6. Local Storage / Session Storage
```javascript
// Save login state
localStorage.setItem('isLoggedIn', 'true');
sessionStorage.setItem('userEmail', email);

// Retrieve data
const isLoggedIn = localStorage.getItem('isLoggedIn');

// Remove data
localStorage.removeItem('isLoggedIn');
```

---

## 🎨 CSS Features

### CSS Variables (Custom Properties)
```css
:root {
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --secondary-color: #f59e0b;
    --dark-color: #1f2937;
    --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --transition: all 0.3s ease;
}
```

### Flexbox & Grid Layouts
```css
/* Flexbox */
.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

/* Grid */
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
}
```

### Media Queries
```css
/* Tablet */
@media (max-width: 1024px) {
    .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Mobile */
@media (max-width: 768px) {
    .grid { grid-template-columns: 1fr; }
    .nav-menu { 
        position: fixed;
        transform: translateY(-100%);
    }
    .nav-menu.active { transform: translateY(0); }
}
```

### Animations
```css
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}
```

---

## 🚀 Deployment on GitHub

### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com)
2. Click **New Repository**
3. Name it `edulearn`
4. Make it **Public**
5. Click **Create Repository**

### Step 2: Upload Files
```bash
# Navigate to project folder
cd edulearn

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: EduLearn E-Learning Platform"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/edulearn.git

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to repository **Settings**
2. Click **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Select **main** branch and **/ (root)** folder
5. Click **Save**
6. Your site will be live at: `https://YOUR_USERNAME.github.io/edulearn/`

---

## 📝 Key Features Summary

| Feature | Description | Technology |
|---------|-------------|------------|
| **Login Validation** | Real-time email & password validation | JavaScript |
| **Responsive Nav** | Mobile hamburger menu | CSS + JavaScript |
| **Live Clock** | Real-time clock in navigation | JavaScript + setInterval |
| **Course Filtering** | Filter by category | JavaScript |
| **Course Search** | Search courses by title/description | JavaScript |
| **Pagination** | Navigate through course pages | JavaScript |
| **Course Modal** | Popup with course details | JavaScript + CSS |
| **Testimonials Slider** | Auto-rotating testimonials | JavaScript |
| **Animated Counters** | Counting animation for stats | JavaScript + IntersectionObserver |
| **FAQ Accordion** | Expand/collapse FAQ items | JavaScript |
| **Scroll Animations** | Elements animate on scroll | IntersectionObserver |
| **Form Validation** | Contact form with validation | JavaScript |
| **Session Management** | Login state persistence | localStorage + sessionStorage |

---

## 🎓 Technologies Used

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Styling, layouts, animations, responsive design |
| **JavaScript (ES6+)** | Interactivity, DOM manipulation, validation |
| **Google Fonts** | Typography (Poppins font family) |
| **No Frameworks** | Pure native implementation |

---

## ✅ Project Requirements Checklist

| Requirement | Status |
|------------|--------|
| ✅ Topic: E-Learning Website | Complete |
| ✅ Minimum 5 Pages | 5 Pages |
| ✅ Max 5 Team Members | 5 Members |
| ✅ Login Page with Validation | Complete with auth |
| ✅ Responsive (Mobile, Tablet, Laptop) | Complete |
| ✅ JavaScript DOM & Events | Extensive use |
| ✅ Clock Feature | Live clock in navbar |
| ✅ addEventListener | Used throughout |
| ✅ GitHub Deployment | Instructions provided |
| ✅ Documentation | This document |
| ✅ Native HTML, CSS, JS Only | No frameworks |

---

## 📞 Contact

For questions or support:
- 📧 Email: info@edulearn.com
- 📞 Phone: +1 (555) 123-4567
- 🌐 Website: https://edulearn.com

---

**© 2024 EduLearn. All rights reserved.**

---

*This project was built as a final project demonstrating proficiency in HTML, CSS, and JavaScript web development.*
