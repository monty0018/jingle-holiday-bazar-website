// Simple JavaScript for slider functionality
document.addEventListener('DOMContentLoaded', function() {
    // Slider functionality
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    let currentSlide = 0;
    
    function showSlide(n) {
        // Hide all slides
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove('active');
            dots[i].classList.remove('active');
        }
        
        // Calculate the correct slide index
        currentSlide = n;
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        
        // Show current slide
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Event listeners for navigation arrows
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Event listeners for dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener('click', function() {
            showSlide(i);
        });
    }
    
    // Auto slide change
    setInterval(nextSlide, 5000);
    
    // Mobile menu functionality
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        if (navMenu.style.display === 'block') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'block';
        }
    });
    
    // Read More functionality
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    
    for (let i = 0; i < readMoreBtns.length; i++) {
        readMoreBtns[i].addEventListener('click', function() {
            const textContent = this.previousElementSibling;
            
            if (textContent.classList.contains('expanded')) {
                textContent.classList.remove('expanded');
                this.textContent = 'Read More';
            } else {
                textContent.classList.add('expanded');
                this.textContent = 'Read Less';
            }
        });
    }
});