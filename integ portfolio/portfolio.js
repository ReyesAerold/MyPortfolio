const changingText = document.getElementById("changing-text");
const textsToType = ["Aerold Steven Reyes", "Web Developer"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = textsToType[textIndex];
    
    if (isDeleting) {
        changingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        changingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textsToType.length;
        typingSpeed = 300;
    }
    
    setTimeout(typeText, typingSpeed);
}

document.addEventListener("DOMContentLoaded", function() {
    typeText();
});

const contactForm = document.getElementById("contact-form");
const contactSuccess = document.getElementById("contact-success");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    clearErrors();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    
    let isValid = true;
    
    if (name === "") {
        showError("name", "Name is required");
        isValid = false;
    } else if (name.length < 2) {
        showError("name", "Name must be at least 2 characters");
        isValid = false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        showError("email", "Email is required");
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError("email", "Please enter a valid email address");
        isValid = false;
    }
    
    if (subject === "") {
        showError("subject", "Subject is required");
        isValid = false;
    } else if (subject.length < 3) {
        showError("subject", "Subject must be at least 3 characters");
        isValid = false;
    }
    
    if (message === "") {
        showError("message", "Message is required");
        isValid = false;
    } else if (message.length < 10) {
        showError("message", "Message must be at least 10 characters");
        isValid = false;
    }
    
    if (isValid) {
        const submitBtn = contactForm.querySelector(".submit-btn");
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            const yourEmail = "aeroldreyes@gmail.com";
            const mailtoSubject = encodeURIComponent(subject);
            const mailtoBody = encodeURIComponent(
                "Name: " + name + "\n" +
                "Email: " + email + "\n\n" +
                "Message:\n" + message
            );
            const mailtoLink = `mailto:${yourEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
            
            document.getElementById("mailto-link").href = mailtoLink;
            
            const formData = {
                type: "contact",
                name: name,
                email: email,
                subject: subject,
                message: message,
                timestamp: new Date().toISOString()
            };
            
            let storedData = JSON.parse(localStorage.getItem("portfolioSubmissions") || "[]");
            storedData.push(formData);
            localStorage.setItem("portfolioSubmissions", JSON.stringify(storedData));
            
            console.log("Contact Form Submitted:", formData);
            
            contactForm.style.display = "none";
            contactSuccess.style.display = "block";
            
            contactForm.reset();
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            submitBtn.disabled = false;
        }, 1000);
    }
});

const feedbackForm = document.getElementById("feedback-form");
const feedbackSuccess = document.getElementById("feedback-success");

feedbackForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    clearFeedbackErrors();
    
    const name = document.getElementById("fb-name").value.trim();
    const rating = document.getElementById("rating").value;
    const message = document.getElementById("feedback-message").value.trim();
    
    let isValid = true;
    
    if (name === "") {
        showFeedbackError("fb-name", "Name is required");
        isValid = false;
    } else if (name.length < 2) {
        showFeedbackError("fb-name", "Name must be at least 2 characters");
        isValid = false;
    }
    
    if (rating === "") {
        showFeedbackError("rating", "Please select a rating");
        isValid = false;
    }
    
    if (message === "") {
        showFeedbackError("fb-message", "Feedback message is required");
        isValid = false;
    } else if (message.length < 5) {
        showFeedbackError("fb-message", "Feedback must be at least 5 characters");
        isValid = false;
    }
    
    if (isValid) {
        const submitBtn = feedbackForm.querySelector(".submit-btn");
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            const feedbackData = {
                type: "feedback",
                name: name,
                rating: rating,
                message: message,
                timestamp: new Date().toISOString()
            };
            
            let storedData = JSON.parse(localStorage.getItem("portfolioSubmissions") || "[]");
            storedData.push(feedbackData);
            localStorage.setItem("portfolioSubmissions", JSON.stringify(storedData));
            
            console.log("Feedback Submitted:", feedbackData);
            
            feedbackForm.style.display = "none";
            feedbackSuccess.style.display = "block";
            
            feedbackForm.reset();
            submitBtn.innerHTML = '<i class="fas fa-comment-dots"></i> Submit Feedback';
            submitBtn.disabled = false;
        }, 1500);
    }
});

function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + "-error");
    input.classList.add("error");
    errorSpan.textContent = message;
}

function clearErrors() {
    const inputs = contactForm.querySelectorAll("input, textarea, select");
    inputs.forEach(input => {
        input.classList.remove("error");
    });
    
    const errorSpans = contactForm.querySelectorAll(".error-message");
    errorSpans.forEach(span => {
        span.textContent = "";
    });
}

function showFeedbackError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + "-error");
    input.classList.add("error");
    errorSpan.textContent = message;
}

function clearFeedbackErrors() {
    const inputs = feedbackForm.querySelectorAll("input, textarea, select");
    inputs.forEach(input => {
        input.classList.remove("error");
    });
    
    const errorSpans = feedbackForm.querySelectorAll(".error-message");
    errorSpans.forEach(span => {
        span.textContent = "";
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

window.addEventListener("scroll", function() {
    const elements = document.querySelectorAll(".project-card, .repo-card, .skill");
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll(".project-card, .repo-card, .skill").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s, transform 0.5s";
});

console.log("Portfolio website loaded successfully!");
console.log("GitHub username: ReyesAerold");

const githubUsername = "ReyesAerold";
const repoContainer = document.getElementById("repo-container");

async function fetchGitHubRepos() {
    try {
        const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
        if (!response.ok) {
            throw new Error('Failed to fetch repositories');
        }
        const repos = await response.json();
        displayRepos(repos);
    } catch (error) {
        console.error('Error fetching GitHub repos:', error);
        repoContainer.innerHTML = '<p>Unable to load repositories at this time.</p>';
    }
}

function displayRepos(repos) {
    if (!repos || repos.length === 0) {
        repoContainer.innerHTML = '<p>No repositories found.</p>';
        return;
    }
    repoContainer.innerHTML = '';
    repos.forEach(repo => {
        const repoCard = document.createElement('div');
        repoCard.className = 'project-card';
        const language = repo.language || 'N/A';
        const stars = repo.stargazers_count || 0;
        const forks = repo.forks_count || 0;
        repoCard.innerHTML = `
            <h3>${repo.name}</h3>
            <p>${repo.description || 'No description available.'}</p>
            <div class="tech-tags">
                <span>${language}</span>
                <span><i class="fas fa-star"></i> ${stars}</span>
                <span><i class="fas fa-code-branch"></i> ${forks}</span>
            </div>
            <a href="${repo.html_url}" target="_blank" class="project-link">
                <i class="fab fa-github"></i> View Repository
            </a>
        `;
        repoContainer.appendChild(repoCard);
    });
}

fetchGitHubRepos();
