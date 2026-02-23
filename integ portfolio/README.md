# Aerold Steven Reyes - IT Portfolio

A personal portfolio website showcasing my skills, projects, and professional profile as an IT student.

## Project Overview

This portfolio website demonstrates my abilities in web development using HTML, CSS, and JavaScript. It includes multiple API integrations and transaction features as required for the course project.

## Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Professional Layout**: Clean and modern design with consistent color scheme
- **Smooth Navigation**: Easy navigation between all sections
- **Dynamic Content**: GitHub repositories loaded dynamically via API

## Sections

1. **Home** - Introduction with profile photo and social links
2. **About Me** - Personal background, career goals, and areas of interest
3. **Skills** - Programming languages, web technologies, and tools
4. **Projects** - Showcase of 3 major projects with descriptions and technologies
5. **GitHub** - Dynamic display of GitHub repositories
6. **Contact** - Contact form with validation
7. **Feedback** - Feedback submission form

## API Integrations

### 1. GitHub API
- **Purpose**: Fetch and display user's GitHub repositories
- **Endpoint**: `https://api.github.com/users/ReyesAerold/repos`
- **Functionality**: Dynamically loads repositories sorted by most recently updated

### 2. Font Awesome CDN
- **Purpose**: Professional icons for skills, social links, and UI elements
- **URL**: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`

### 3. RandomUser API (Profile Photo)
- **Purpose**: Generate a placeholder profile photo
- **Endpoint**: `https://randomuser.me/api/portraits/men/32.jpg`

## Transaction Features

### Transaction 1: Contact Form
- **Type**: User inquiry submission
- **Fields**: Name, Email, Subject, Message
- **Validation**: JavaScript validation for all fields
  - Name: Required, minimum 2 characters
  - Email: Required, valid email format
  - Subject: Required, minimum 3 characters
  - Message: Required, minimum 10 characters
- **Processing**: Data stored in localStorage (simulating database)
- **Response**: Success message displayed after submission

### Transaction 2: Feedback Form
- **Type**: User feedback submission
- **Fields**: Name, Rating (1-5 stars), Feedback message
- **Validation**: JavaScript validation for all fields
  - Name: Required, minimum 2 characters
  - Rating: Required, must select a rating
  - Message: Required, minimum 5 characters
- **Processing**: Data stored in localStorage (simulating database)
- **Response**: Success message displayed after submission

## Technologies Used

- **HTML5** - Website structure
- **CSS3** - Layout and design (including Flexbox and Grid)
- **JavaScript** - Interactivity and API handling
- **Font Awesome** - Icons

## How to View

1. Download or clone this repository
2. Open `portfolio.html` in any web browser
3. Navigate through all sections using the navigation menu

## Project Files

- `portfolio.html` - Main HTML structure
- `portfolio.css` - Styling and responsive design
- `portfolio.js` - JavaScript for APIs and transactions
- `README.md` - This file

## Future Improvements

- Add real email service integration (Formspree or EmailJS)
- Add more projects
- Include a blog section
- Add dark/light mode toggle

## Credits

- Profile photo: RandomUser API
- Icons: Font Awesome
- GitHub data: GitHub REST API

---

**Student**: Aerold Steven Reyes  
**Course**: BSIT  
**Submission Date**: February 20, 2026
