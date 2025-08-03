// Script for Helping Hands NGO Website

// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Handle form submission
    const volunteerForm = document.getElementById('volunteerForm');
    
    if (volunteerForm) {
        volunteerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            
            // Simple validation
            if (firstName && lastName && email) {
                // In a real application, you would send this data to a server
                // For this example, we'll just show a success message
                alert(`Thank you ${firstName} ${lastName}! Your volunteer application has been submitted successfully. We will contact you at ${email} soon.`);
                
                // Reset the form
                volunteerForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
    
    // Add smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Check if it's an internal link
            if (targetId.startsWith('#')) {
                e.preventDefault();
                
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Close mobile menu if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        const navbarToggle = document.querySelector('.navbar-toggler');
                        navbarToggle.click();
                    }
                    
                    // Scroll to section
                    window.scrollTo({
                        top: targetSection.offsetTop - 70, // Adjust for fixed navbar
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Add animation to elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.card, .about-section h2, .volunteer-section h2, .contact-section h2');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 50) {
                element.style.opacity = 1;
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial styles for animation
    const animatedElements = document.querySelectorAll('.card, .about-section h2, .volunteer-section h2, .contact-section h2');
    animatedElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run on scroll and initially
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
    
    // Add hover effect to cards
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
