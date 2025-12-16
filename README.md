## IT Intern Portfolio Sample

This is a sample portfolio website built with HTML, CSS, and JavaScript, designed for IT graduates seeking internship opportunities. The site features a modern glassmorphism design with hero section, skills matrix, projects showcase, education, and contact information.

### Features

- Fully responsive design
- Glassmorphism effects with backdrop blur
- Optimized images for web (WebP for hero, compressed for projects)
- Accessible navigation and content structure

### File Structure

```
├── index.html          # Main page
├── style.css           # Stylesheets
├── script.js           # JavaScript (if any)
├── assets/
│   ├── docs/
│   │   └── resume.pdf  # Your resume file
│   └── images/
│       ├── hero.webp   # Hero background image (optimized)
│       └── project-scanner.jpg  # Project screenshot (optimized)
└── README.md           # This file
```

### Setup Instructions

1. Copy all files to your web server or local directory.
2. Open `index.html` in a modern web browser.
3. Customize the content by replacing placeholders (see below).
4. Upload your assets to the appropriate directories.
5. Test responsiveness on different screen sizes.

### Local Development Setup

This project is a static website with no build process or backend. Here's how to set it up for development:

#### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, or Edge)
- VS Code (recommended editor) or any text editor

#### Getting Started
1. **Clone or download** the project files.
2. **Open the project** in your editor (VS Code recommended).

#### Running Locally

**Option 1: Direct Browser (Simplest)**
- Double-click `index.html` in your file explorer
- Note: Some features may not work due to CORS restrictions

**Option 2: Local HTTP Server (Recommended for full functionality)**

Using Python (if installed):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then visit `http://localhost:8000`

Using Node.js (live-server):
```bash
npm install -g live-server
live-server
```
Then visit `http://localhost:8080` (default port)

Using VS Code:
- Install "Live Server" extension by Ritwick Dey
- Right-click `index.html` > "Open with Live Server"
- Site opens at `http://127.0.0.1:5500`

**Option 3: Docker (Advanced)**
```bash
# Create Dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
# Then: docker build -t portfolio . && docker run -p 8080:80 portfolio
```

#### Development Workflow
1. Make changes to HTML/CSS/JS files
2. Refresh browser to see updates
3. Use browser dev tools (F12) for debugging
4. Test on different screen sizes using responsive mode
5. Commit changes to version control

#### Recommended Tools
- **VS Code**: Primary editor with extensions for HTML, CSS, and Live Server
- **Browser DevTools**: Inspect and debug the site
- **Git**: Version control for changes
- **Image optimizers**: For compressing new images (TinyPNG, ImageOptim)

### Customization Guide

Replace all placeholder text and assets with your actual information:

#### Personal Information
- **[Your Name]**: Replace in header navigation, footer, and title tag with your full name
- **Hero Title**: "IT Grad Seeking Internship" - update to reflect your current status
- **[Target Internship Role]**: "Cloud Operations" - replace with your desired role (e.g., "Backend Development", "DevOps")

#### Contact Information
- **Email**: `your.email@domain.com` → your actual email
- **LinkedIn**: `linkedin.com/in/yourprofile` → your LinkedIn profile URL
- **GitHub**: `github.com/yourusername` → your GitHub profile URL

#### Education & Certifications
- **[University Name], [Graduation Year]**: Replace with your actual institution and graduation date
- **B.S. Information Technology**: Update degree and major if different
- **Coursework**: Replace with your relevant coursework
- **Certifications**: Update with your actual certifications:
  - CompTIA A+ (2024) → your current certs
  - AWS Certified Cloud Practitioner (Expected 2025) → your obtained/expected certs

#### Projects Section
- **Project Title**: "Automated Network Scanner (Capstone)" → your project name
- **Project Description**: Update the description with your actual project details
- **Project Link**: `https://github.com/yourusername/scanner` → your GitHub repo URL
- **Project Image**: Replace `assets/images/project-scanner.jpg` with your screenshot

#### Hero Image
- Replace `assets/images/hero.webp` with a high-quality banner image representing your professional goals
- Recommended: 1920x1080 or similar web resolution

#### Resume
- Replace `assets/docs/resume.pdf` with your resume file
- Ensure the file is optimized for web viewing (under 2MB)

#### Colors and Branding
- The design uses CSS custom properties in `:root` for easy color customization
- Primary color: blue (#2563eb)
- Accent color: green (#7effd4)
- Update these to match your branding preferences

### Technical Notes

- Hero image optimized to WebP format for better compression
- Project images compressed while maintaining quality
- Progressive JPEG format used for better loading experience
- CSS uses modern features: backdrop-filter, CSS grid/flexbox

### Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive
- Graceful fallbacks for older browsers

### Customization Tips

1. Keep image file sizes reasonable (< 100KB for project images)
2. Use descriptive alt text for images
3. Update meta tags in `<head>` for SEO
4. Test all links work correctly
5. Consider adding more projects as needed
6. Customize the hero gradient background if desired

For advanced customization or adding sections, knowledge of HTML/CSS is recommended.
