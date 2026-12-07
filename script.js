// Toggle Dark/Light Mode 
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';
    
    if (currentTheme !== 'dark') {
        newTheme = 'dark';
        themeBtn.textContent = '😎'; // Switch button to sun icon
    } else {
        themeBtn.textContent = '😃'; // Switch button to moon icon
    }
    
    document.documentElement.setAttribute('data-theme', newTheme);
});

// Simple Contact Form submission interceptor
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for being with us, we will contact you later.');
    contactForm.reset();
});