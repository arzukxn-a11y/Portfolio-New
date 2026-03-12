# Complete Source Code Files

This document lists all the source code files for the portfolio website.

## Frontend Files

### 1. Main Application
**Location**: `/app/frontend/src/App.js`
- Complete React application with all sections
- Smooth scroll navigation
- Hero, About, Experience, Projects, Skills, and Contact sections

### 2. Application Styles
**Location**: `/app/frontend/src/App.css`
- Gradient text effect
- Smooth scroll behavior
- Custom animations
- Hover effects

### 3. Global Styles
**Location**: `/app/frontend/src/index.css`
- Tailwind CSS imports
- CSS variables for theming
- Base styles

### 4. HTML Template
**Location**: `/app/frontend/public/index.html`
- Meta tags and SEO
- Font imports (Inter)
- Emergent badge integration
- Analytics setup

### 5. Package Configuration
**Location**: `/app/frontend/package.json`
- All dependencies listed
- Build scripts
- React 19.0.0
- Tailwind CSS 3.4.17
- Full UI component library

### 6. Tailwind Configuration
**Location**: `/app/frontend/tailwind.config.js`
- Theme customization
- Plugin configurations
- Responsive breakpoints

### 7. Environment Variables
**Location**: `/app/frontend/.env`
```
REACT_APP_BACKEND_URL=https://portfolio-hub-1324.preview.emergentagent.com
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false
```

## Backend Files

### 1. Server Application
**Location**: `/app/backend/server.py`
- FastAPI application
- MongoDB integration
- CORS configuration
- Status check API endpoints

### 2. Python Dependencies
**Location**: `/app/backend/requirements.txt`
- FastAPI 0.110.1
- Motor 3.3.1 (MongoDB async driver)
- Pydantic for data validation
- All required Python packages

## Key Code Sections

### Navigation Component (in App.js)
```javascript
<nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50">
  // Logo and navigation links
</nav>
```

### Hero Section (in App.js)
```javascript
<section className="min-h-screen flex flex-col items-center justify-center">
  <h1>Hello, I'm <span className="gradient-text">Aakansha.</span></h1>
  <h2>nice to meet you!</h2>
  // Current role and location
</section>
```

### About Section (in App.js)
```javascript
<section ref={aboutRef} className="py-20 bg-white">
  // Professional summary
  // Profile image
  // Key achievements
  // LinkedIn CTA
</section>
```

### Experience Section (in App.js)
```javascript
<section ref={experienceRef} className="py-20 bg-gray-50">
  // Two experience cards
  // Achievement metrics
  // Date ranges
</section>
```

### Projects Section (in App.js)
```javascript
<section ref={projectsRef} className="py-20 bg-white">
  // Four project cards with images
  // Impact metrics
  // Technology tags
</section>
```

### Skills & Education (in App.js)
```javascript
<section ref={skillsRef} className="py-20 bg-gray-50">
  // Core competencies grid
  // Education details
</section>
```

### Contact Section (in App.js)
```javascript
<section ref={contactRef} className="py-20 bg-white">
  // LinkedIn and Email CTA buttons
</section>
```

## Complete File Paths for Direct Access

1. `/app/frontend/src/App.js` - Main React component (569 lines)
2. `/app/frontend/src/App.css` - Custom styles
3. `/app/frontend/src/index.css` - Global styles with Tailwind
4. `/app/frontend/src/index.js` - React entry point
5. `/app/frontend/public/index.html` - HTML template
6. `/app/frontend/package.json` - Dependencies and scripts
7. `/app/frontend/tailwind.config.js` - Tailwind config
8. `/app/frontend/postcss.config.js` - PostCSS config
9. `/app/frontend/.env` - Environment variables
10. `/app/backend/server.py` - FastAPI backend
11. `/app/backend/requirements.txt` - Python dependencies
12. `/app/backend/.env` - Backend environment variables

## How to Run

### Development
```bash
# Frontend (automatically running on port 3000)
cd /app/frontend
yarn start

# Backend (automatically running on port 8001)
cd /app/backend
uvicorn server:app --host 0.0.0.0 --port 8001
```

### Services (via Supervisor)
```bash
# Restart all services
sudo supervisorctl restart all

# Check status
sudo supervisorctl status

# Individual restarts
sudo supervisorctl restart frontend
sudo supervisorctl restart backend
```

## Viewing the Website

**Live URL**: https://creative-folio-358.preview.emergentagent.com/

The website features:
- Responsive design (mobile, tablet, desktop)
- Smooth scroll navigation
- Professional portfolio sections
- Interactive elements
- Modern UI with Tailwind CSS

## Content Summary

### Personal Information
- **Name**: Aakansha Maurya
- **Title**: Product Manager
- **Location**: Bangalore, India
- **LinkedIn**: https://www.linkedin.com/in/aakanshamaurya
- **Email**: aakansha.maurya57@gmail.com

### Experience
1. **Project Associate Executive** at Infopace Management (Jan 2025 - Present)
2. **Data Analytics Intern** at Tata Insights and Quants (Mar 2024 - Jun 2024)

### Projects
1. Accelerator Platform & Product Playbook (2025)
2. Uninterrupted Wireless Charging for EVs (2024)
3. Breast Cancer Classification Model (2024)
4. Cognitive Impact of Music & Mantra (2023-2024)

### Education
- Bachelor of Technology in Electronics and Communication
- JAIN (Deemed-To-Be) University (2020-2024)
- GPA: 3.3/4.0

---

All code is production-ready and deployed at the URL above.
