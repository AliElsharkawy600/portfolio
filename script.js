// script.js

document.addEventListener("DOMContentLoaded", () => {

    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
        // Toggle ARIA attribute for accessibility
        const isExpanded = navMenu.classList.contains("active");
        hamburger.setAttribute("aria-expanded", isExpanded);
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        });
    });

    // --- Project Modal Logic ---
    const modal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const projectDetailButtons = document.querySelectorAll(".project-details-btn");
    const closeButton = document.querySelector(".close-button");

    // Dummy data for projects
    const projectData = {
        "E-commerce Platform": "This is a detailed description of the e-commerce platform. It was built using the MERN stack and includes features like user authentication, product catalog, shopping cart, and a checkout process. The front-end is fully responsive.",
        "Task Management App": "This is a detailed description of the task management app. A simple yet powerful tool for organizing daily tasks. Built with vanilla JavaScript, it features drag-and-drop functionality and local storage to save tasks."
    };

    projectDetailButtons.forEach(button => {
        button.addEventListener("click", () => {
            const projectCard = button.closest('.project-card');
            const title = projectCard.querySelector('.project-title').innerText;
            
            modalTitle.innerText = title;
            modalDescription.innerText = projectData[title] || "Details for this project are not available yet.";
            
            modal.style.display = "flex";
        });
    });

    const closeModal = () => {
        modal.style.display = "none";
    };

    closeButton.addEventListener("click", closeModal);

    // Close modal on outside click
    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    // --- Contact Form Handling ---
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Prevent actual form submission

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        
        // Basic validation
        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
            return;
        }

        // On successful submission (mock)
        alert("Thank you for your message! I'll get back to you soon.");
        contactForm.reset(); // Clear the form
    });
    
    // --- Fade-in on Scroll Animation ---
    const sections = document.querySelectorAll(".content-section");

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of the item must be visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

});