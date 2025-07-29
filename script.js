document.addEventListener('DOMContentLoaded', function() {
    // Navigation tabs handling
    const navTabs = document.querySelectorAll('.nav-tab');
    const contentSections = document.querySelectorAll('.content-section');
    
    // Function to update active tab and show corresponding section
    function setActiveTab(targetTab) {
        // Remove active class from all tabs
        navTabs.forEach(tab => tab.classList.remove('active'));
        // Add active class to clicked tab
        targetTab.classList.add('active');
        // Hide all sections
        contentSections.forEach(section => {
            section.style.display = 'none';
            section.style.opacity = '0';
        });
        // Show the corresponding section
        const sectionId = targetTab.textContent.toLowerCase();
        const targetSection = document.querySelector(`.content-section[data-section="${sectionId}"]`);
        if (targetSection) {
            targetSection.style.display = 'block';
            // Trigger fade-in effect
            setTimeout(() => {
                targetSection.style.opacity = '1';
                targetSection.style.transform = 'translateY(0)';
            }, 50);
        }
    }
    
    // Add click event listeners to tabs
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            setActiveTab(tab);
        });
    });
    
    // Set initial state: show About section
    const aboutTab = document.querySelector('.nav-tab.active');
    if (aboutTab) {
        setActiveTab(aboutTab);
    }

    // Contact form handling with Formspree
    const contactForm = document.querySelector('.contact-form form');
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');
    const formBtn = document.querySelector('.form-button');

    // Function to validate form
    function validateForm() {
        const requiredInputs = document.querySelectorAll('.form-input[required], .form-textarea[required]');
        const isValid = Array.from(requiredInputs).every(input => input.value.trim() !== '');
        
        if (isValid) {
            formBtn.removeAttribute("disabled");
            formBtn.style.opacity = '1';
        } else {
            formBtn.setAttribute("disabled", "");
            formBtn.style.opacity = '0.6';
        }
    }

    // Add event listeners for form validation
    if (formInputs.length > 0) {
        formInputs.forEach(input => {
            input.addEventListener("input", validateForm);
            input.addEventListener("blur", validateForm);
        });
        
        // Initial validation
        validateForm();
    }

    // Handle form submission with Formspree
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            
            // Disable form during submission
            formBtn.setAttribute("disabled", "");
            formBtn.textContent = "Sending...";
            formInputs.forEach(input => input.setAttribute("readonly", ""));

            // Send to Formspree
            fetch('https://formspree.io/f/xvgregyk', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    console.log("SUCCESS! Message sent via Formspree");
                    showNotification("Message sent successfully! I'll get back to you soon.", "success");
                    contactForm.reset();
                } else {
                    throw new Error('Network response was not ok');
                }
            })
            .catch(error => {
                console.error("FAILED...", error);
                showNotification("Failed to send message. Please try again or contact me directly.", "error");
            })
            .finally(() => {
                // Re-enable form
                formBtn.textContent = "Send Message";
                formInputs.forEach(input => input.removeAttribute("readonly"));
                validateForm();
            });
        });
    }

    // Function to show notifications
    function showNotification(message, type) {
        // Remove any existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement("div");
        notification.className = "notification";
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #4CAF50, #45a049)' : 'linear-gradient(135deg, #f44336, #da190b)'};
            color: white;
            padding: 15px 25px;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            font-family: inherit;
            font-size: 14px;
            font-weight: 500;
            max-width: 350px;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Trigger animation
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }
});