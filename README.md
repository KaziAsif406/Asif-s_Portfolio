# Kazi Asif Raihan - Developer Portfolio

A modern, clean, and developer-centric personal portfolio website inspired by minimalist design principles. Built with vanilla HTML, CSS, and JavaScript.

## 🎯 Features

- **Modern Design**: Clean, minimalist aesthetics with a code-inspired theme
- **Responsive Layout**: Fully responsive for desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatically adapts to system dark mode preferences
- **Smooth Animations**: Subtle animations and transitions for enhanced UX
- **Interactive Elements**: Hover effects, smooth scrolling, and interactive forms
- **Performance Optimized**: Fast loading, smooth 60fps animations
- **Accessibility**: Semantic HTML and keyboard navigation support
- **SEO Friendly**: Proper meta tags and structured content

## 📂 File Structure

```
portfolio/
├── index.html          # Main HTML file with all sections
├── styles.css         # Complete styling with CSS variables
├── script.js          # JavaScript for interactivity
└── README.md          # This file
```

## 🎨 Sections Included

1. **Navigation Bar** - Fixed header with smooth scroll behavior
2. **Hero Section** - Eye-catching introduction with code snippet mockup
3. **About Me** - Personal introduction with statistics
4. **Skills** - Organized skill categories with progress bars
5. **Projects** - Featured projects with tech stack badges
6. **Experience & Education** - Timeline view of education and roles
7. **Certifications** - Achievements and awards
8. **Contact** - Contact form and social links
9. **Footer** - Terminal-style status bar

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- No build tools or dependencies required (vanilla HTML/CSS/JS)

### Installation

1. **Clone or Download** the portfolio files:
   ```bash
   git clone https://github.com/KaziAsif406/portfolio.git
   cd portfolio
   ```

2. **Open in Browser**:
   - Double-click `index.html` to open in your default browser, OR
   - Use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (with http-server)
     npx http-server
     ```
   - Visit `http://localhost:8000` in your browser

## 🎨 Customization Guide

### Change Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --accent-primary: #3b82f6;      /* Primary blue */
    --accent-secondary: #10b981;    /* Accent green */
    --accent-tertiary: #a855f7;     /* Accent purple */
    --primary-dark: #0f172a;        /* Dark background */
    --primary-light: #ffffff;       /* Light background */
    /* ... more variables ... */
}
```

### Update Content
Edit `index.html` to customize:
- Name and introduction
- Skills and expertise
- Projects and descriptions
- Experience and education
- Contact information

### Add More Projects
In the `<!-- Projects Section -->`:
```html
<div class="project-card">
    <div class="project-header">
        <h3>Project Name</h3>
    </div>
    <p class="project-description">Project description...</p>
    <div class="project-tech">
        <span class="tech-badge">Technology 1</span>
        <span class="tech-badge">Technology 2</span>
    </div>
    <div class="project-links">
        <a href="#" class="project-link">Live Demo</a>
        <a href="#" class="project-link github">GitHub</a>
    </div>
</div>
```

### Modify Typography
Update font families in `styles.css`:
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-serif: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Courier New', monospace;
```

## 🌐 Deployment

### Deploy to GitHub Pages
1. Create a repository named `username.github.io`
2. Push the portfolio files
3. Visit `https://username.github.io`

### Deploy to Netlify
1. Connect GitHub repository to Netlify
2. Set build command: (leave empty for static sites)
3. Set publish directory: `.` (root)

### Deploy to Vercel
1. Create account at vercel.com
2. Connect GitHub repository
3. Deploy with one click

### Deploy to Any Hosting
Upload all files to your web hosting service:
- FTP/SFTP to your server
- Use hosting control panel
- Deploy using CI/CD pipeline

## 🔧 JavaScript Features

- **Smooth Scrolling**: Automatic anchor link handling
- **Mobile Menu**: Responsive hamburger navigation
- **Form Handling**: Email integration for contact form
- **Animations**: Intersection Observer for scroll animations
- **Performance**: Lazy loading and optimized animations
- **Accessibility**: Keyboard navigation support
- **Easter Egg**: Check the console! 🎉

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## ✨ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 🎯 Performance Metrics

- Page Load Time: < 1 second
- Lighthouse Score: 95+
- Mobile Friendly: Yes
- Core Web Vitals: Optimized

## 📝 Customization Checklist

- [ ] Update name and introduction
- [ ] Add personal photo/avatar
- [ ] Update skills and expertise
- [ ] Add your projects
- [ ] Update contact information
- [ ] Customize colors and fonts
- [ ] Add social media links
- [ ] Test on mobile devices
- [ ] Deploy to hosting

## 🤝 Contributing

Feel free to fork, modify, and use this template for your own portfolio!

## 📄 License

This portfolio template is free to use for personal and commercial projects.

## 🙋 Support

For questions or issues:
- Email: kaziasif2k03@gmail.com
- GitHub: https://github.com/KaziAsif406
- LinkedIn: https://linkedin.com/in/kazi-asif-raihan

## 🙌 Credits

- Fonts: Google Fonts (Inter, Space Grotesk, JetBrains Mono)
- Icons: SVG from system fonts
- Inspiration: Modern minimalist design patterns
- Framework: Vanilla HTML, CSS, JavaScript

---

**Made with ❤️ by Kazi Asif Raihan**

Built with attention to detail and a passion for clean code. Feel free to customize and make it your own!

