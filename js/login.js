/**
 * EduLearn - Login Page JavaScript
 * Handles login form validation and authentication
 */

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const rememberMe = document.getElementById('rememberMe');
    const loginBtn = document.getElementById('loginBtn');
    
    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
    });
    
    // Real-time validation
    emailInput.addEventListener('input', validateEmail);
    emailInput.addEventListener('blur', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    passwordInput.addEventListener('blur', validatePassword);
    
    // Form submission
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        
        if (isEmailValid && isPasswordValid) {
            handleLogin();
        }
    });
    
    // Validate email
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailError = document.getElementById('emailError');
        
        // Clear previous errors
        emailInput.classList.remove('error');
        emailError.textContent = '';
        
        if (email === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        }
        
        return true;
    }
    
    // Validate password
    function validatePassword() {
        const password = passwordInput.value;
        const passwordError = document.getElementById('passwordError');
        
        // Clear previous errors
        passwordInput.classList.remove('error');
        passwordError.textContent = '';
        
        if (password === '') {
            showError(passwordInput, passwordError, 'Password is required');
            return false;
        }
        
        if (password.length < 6) {
            showError(passwordInput, passwordError, 'Password must be at least 6 characters');
            return false;
        }
        
        return true;
    }
    
    // Show error
    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
    }
    
    // Handle login
    function handleLogin() {
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        
        // Show loader
        const btnText = loginBtn.querySelector('.btn-text');
        const btnLoader = loginBtn.querySelector('.btn-loader');
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';
        loginBtn.disabled = true;
        
        // Simulate API call
        setTimeout(function() {
            // Check demo credentials or any valid email/password combination
            if ((email === 'student@edulearn.com' && password === 'password123') ||
                (email.includes('@') && password.length >= 6)) {
                
                // Store session
                if (rememberMe.checked) {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                } else {
                    sessionStorage.setItem('isLoggedIn', 'true');
                    sessionStorage.setItem('userEmail', email);
                }
                
                // Redirect to home page
                window.location.href = 'home.html';
            } else {
                // Show error for demo credentials mismatch
                showError(emailInput, document.getElementById('emailError'), 'Invalid email or password');
                showError(passwordInput, document.getElementById('passwordError'), 'Please use demo credentials');
                
                // Reset button
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
                loginBtn.disabled = false;
            }
        }, 1000);
    }
    
    // Check if already logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') || localStorage.getItem('isLoggedIn');
    if (isLoggedIn) {
        window.location.href = 'home.html';
    }
});
