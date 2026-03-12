# Portfolio Website - Complete Code Documentation

This document contains the complete source code for the professional portfolio website created for Aakansha Maurya.

## Project Structure

```
/app/
├── backend/
│   ├── server.py              # FastAPI backend server
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.js            # Main React application
│   │   ├── App.css           # Application styles
│   │   └── index.css         # Global styles (Tailwind setup)
│   ├── public/
│   │   └── index.html        # HTML template
│   ├── package.json          # Node dependencies
│   ├── tailwind.config.js    # Tailwind configuration
│   └── .env                  # Environment variables
```

## Technology Stack

### Frontend
- **React 19.0.0** - UI framework
- **React Router DOM 7.5.1** - Client-side routing
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Lucide React 0.507.0** - Icon library
- **Axios 1.8.4** - HTTP client

### Backend
- **FastAPI 0.110.1** - Python web framework
- **MongoDB (Motor 3.3.1)** - Database with async driver
- **Pydantic 2.6.4** - Data validation

## Key Features

### 1. Hero Section
- Full-screen introduction with gradient text effect
- Social media links (LinkedIn, Email)
- Smooth scroll navigation
- Animated scroll indicator

### 2. About Me Section
- Professional summary with profile image
- Key achievements with color-coded bullets
- Call-to-action button to LinkedIn

### 3. Experience Section
- Two detailed work experiences
- Achievement cards with metrics
- Icon badges for visual appeal
- Date ranges clearly displayed

### 4. Projects Section
- Four project cards with images
- Category badges (Product Management, R&D, Data Analytics, Research)
- Impact metrics highlighted
- Technology tags
- Hover effects for interactivity

### 5. Skills & Education Section
- Grid layout for core competencies (10 skills)
- Education card with degree details
- Clean, organized presentation

### 6. Navigation
- Fixed header with smooth scroll
- Logo and professional title
- Responsive navigation links
- Sticky positioning

## Design Features

### Colors
- **Primary Gradient**: Blue (#667eea) to Purple (#764ba2)
- **Accent Colors**: Blue, Purple, Teal, Orange
- **Background**: Light gray (#f9fafb) and white
- **Text**: Gray scale for hierarchy

### Typography
- **Font**: System fonts (-apple-system, BlinkMacSystemFont, etc.)
- **Sizes**: Responsive scaling from mobile to desktop
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Layout
- **Max Width**: 1280px (6xl) for content sections
- **Padding**: Consistent 24px (6) horizontal padding
- **Spacing**: Generous vertical spacing (80px between sections)
- **Grid**: Responsive 2-column grid for projects

### Interactive Elements
- Smooth scroll behavior
- Hover effects on cards and buttons
- Scale transforms on images
- Color transitions on links and buttons

## Component Breakdown

### App.js Structure

```javascript
const App = () => {
  // Refs for smooth scrolling
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  return (
    <div className="App">
      <Navigation />      {/* Fixed header */}
      <HeroSection />     {/* Full-screen intro */}
      <AboutSection />    {/* Biography and image */}
      <ExperienceSection /> {/* Work history */}
      <ProjectsSection /> {/* Portfolio items */}
      <SkillsSection />   {/* Competencies & education */}
      <ContactSection />  {/* CTA buttons */}
    </div>
  );
};
```

## Backend API

### Endpoints

1. **GET /api/**
   - Simple health check
   - Returns: `{"message": "Hello World"}`

2. **POST /api/status**
   - Create status check entry
   - Body: `{"client_name": "string"}`
   - Returns: StatusCheck object with ID and timestamp

3. **GET /api/status**
   - Retrieve all status checks
   - Returns: Array of StatusCheck objects

### Database Schema

```python
StatusCheck:
  - id: str (UUID)
  - client_name: str
  - timestamp: datetime (ISO format)
```

## Styling Approach

### Tailwind CSS Classes Used

**Layout & Spacing:**
- `max-w-{size}`, `mx-auto`, `px-{n}`, `py-{n}`
- `grid`, `grid-cols-{n}`, `gap-{n}`
- `flex`, `items-center`, `justify-between`

**Typography:**
- `text-{size}`, `font-{weight}`, `text-{color}`
- `leading-{n}`, `tracking-{n}`

**Colors & Backgrounds:**
- `bg-{color}-{shade}`, `text-{color}-{shade}`
- `bg-gradient-to-{direction}`

**Effects:**
- `shadow-{size}`, `rounded-{size}`
- `hover:`, `transition-{property}`
- `backdrop-blur-{size}`

### Custom CSS

```css
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

html {
  scroll-behavior: smooth;
}

section {
  scroll-margin-top: 80px;
}
```

## Image Sources

All images are sourced from Unsplash:
1. Profile: `photo-1494790108377-be9c29b29330`
2. Project 1: `photo-1460925895917-afdab827c52f`
3. Project 2: `photo-1593941707882-a5bba14938c7`
4. Project 3: `photo-1576091160399-112ba8d25d1d`
5. Project 4: `photo-1559757148-5c350d0d3c56`

## Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy (h1, h2, h3, h4)
- Alt text for images
- Test IDs for automated testing
- Keyboard-navigable elements
- Sufficient color contrast

## Responsive Design

### Breakpoints
- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (full layout)

### Mobile Optimizations
- Stacked layout for mobile
- Hidden navigation menu on small screens
- Responsive font sizes
- Touch-friendly button sizes

## Performance Optimizations

1. **Image Optimization**: All images loaded from CDN with size parameters
2. **CSS**: Tailwind purges unused styles in production
3. **Code Splitting**: React lazy loading (can be added)
4. **Smooth Animations**: CSS transforms over position changes

## Testing

### Test IDs Included
- `hero-section`, `hero-title`, `hero-subtitle`
- `about-section`, `about-profile-image`
- `experience-section`, `experience-card-1`, `experience-card-2`
- `project-card-1`, `project-card-2`, `project-card-3`, `project-card-4`
- `skills-section`, `contact-section`
- Navigation: `nav-about`, `nav-experience`, `nav-projects`, `nav-skills`, `nav-contact`

## Deployment

The application is configured to run on Emergent's infrastructure:

### Environment Variables
- `REACT_APP_BACKEND_URL`: Backend API URL
- `MONGO_URL`: MongoDB connection string (backend)
- `DB_NAME`: Database name

### Services
- Frontend: Port 3000 (managed by supervisor)
- Backend: Port 8001 (managed by supervisor)
- MongoDB: Local instance
- Nginx: Reverse proxy

## Future Enhancements

1. **Add Blog Section**: Showcase articles and thoughts
2. **Dark Mode**: Theme toggle for user preference
3. **Contact Form**: Direct messaging capability
4. **Animation Library**: Framer Motion for advanced animations
5. **Project Details**: Modal or separate pages for each project
6. **Testimonials**: Client/colleague recommendations
7. **Resume Download**: PDF download button
8. **Analytics**: Track visitor engagement

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This is a custom portfolio website created for Aakansha Maurya.

---

**Created with**: Emergent Agent
**Last Updated**: 2025
