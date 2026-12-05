# Saad Zimat - Portfolio Website

A modern, responsive portfolio website showcasing my experience as a Senior Java Backend Engineer.

## 🚀 Features

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Portfolio layout** - A Pro*C modernization case, chronological experience, and expertise in SOLID and software craftsmanship
- **Bilingual portfolio** - English at `/` and French at `/fr/`, with a language switcher on both pages
- **Theme switch** - Dark by default, with a light option that remembers your preference across languages
- **Fast Loading** - Static pages with a shared stylesheet
- **SEO Friendly** - Proper meta tags and semantic HTML structure
- **Easy to Update** - Simple HTML structure for quick content updates

## 🛠️ Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript for the theme, active section, and copyright year
- Google Fonts (Geist and Geist Mono)
- GitHub Pages for hosting

## 📦 Project Structure

```
.
├── index.html                    # English portfolio
├── fr/index.html                 # French portfolio
├── styles.css                    # Shared styles
├── theme.js                      # Shared theme preference
├── site.js                       # Active navigation and footer year
├── cv_english.pdf                # English CV
├── cv_french.pdf                 # French CV
├── .github/workflows/deploy.yml  # GitHub Actions workflow
└── README.md                     # This file
```

## 🚀 Deployment to GitHub Pages

### Prerequisites

1. A GitHub account
2. Git installed on your machine

### Step-by-Step Deployment

1. **Create a new GitHub repository**
   - Go to GitHub.com
   - Click the "+" icon → "New repository"
   - Name it: `your-username.github.io` (replace `your-username` with your actual GitHub username)
   - Set visibility to "Public"
   - **DO NOT** initialize with README, .gitignore, or license
   - Click "Create repository"

2. **Initialize and push your portfolio**
   ```bash
   # Navigate to your portfolio folder
   cd /path/to/portfolio
   
   # Initialize git repository
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial portfolio deployment"
   
   # Add remote (replace YOUR-USERNAME with your GitHub username)
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings" → "Pages" (in the left sidebar)
   - Under "Build and deployment":
     - Source: Select "GitHub Actions"
   - The workflow will automatically deploy your site

4. **Wait for deployment**
   - Go to the "Actions" tab in your repository
   - Wait for the workflow to complete (usually takes 1-2 minutes)
   - Once the green checkmark appears, your site is live!

5. **Visit your portfolio**
   - Your site will be available at: `https://your-username.github.io`

### Alternative: Use a Custom Repository Name

If you want to use a different repository name (e.g., `portfolio`):

1. Create repository named `portfolio` instead
2. Your site will be available at: `https://your-username.github.io/portfolio`
3. No changes needed to the configuration files

## 🎨 Customization

### Update Your Information

Edit `index.html` and `fr/index.html` together to update:

- **Contact Details** (email, phone, location)
- **Experience** (add/modify timeline items)
- **Skills** (update technology stacks)
- **About Section** (modify your bio)

### Change Colors

Modify the CSS variables in `styles.css`:

```css
:root {
    --bg-primary: #0a0e17;
    --text-primary: #f3f6fd;
    --accent-primary: #a4c7ff;
    --accent-ink: #0c1930;
}
```

### Add New Sections

Add new `<section>` elements following the existing pattern:

```html
<section class="portfolio-section" id="projects" aria-labelledby="projects-title">
    <div class="container section-layout">
        <h2 id="projects-title">Projects</h2>
        <!-- Your content here -->
    </div>
</section>
```

## 📝 Adding Your CV

1. Generate your CV as a PDF
2. Save the English version as `cv_english.pdf` and the French version as `cv_french.pdf` in the root directory

## 🔧 Local Development

To test your portfolio locally:

1. **Simple HTTP Server (Python)**
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000/` for English or `http://localhost:8000/fr/` for French.

2. **Using Live Server (VS Code)**
   - Install "Live Server" extension
   - Right-click `index.html`
   - Select "Open with Live Server"

## 🌐 Custom Domain (Optional)

To use your own domain with GitHub Pages:

1. Go to Settings → Pages in your GitHub repository
2. Under "Custom domain", enter your domain name
3. Add the following DNS records at your domain provider:
   - For apex domain (example.com):
     - Four A records pointing to:
       - 185.199.108.153
       - 185.199.109.153
       - 185.199.110.153
       - 185.199.111.153
   - For www subdomain (www.example.com):
     - CNAME record pointing to: `your-username.github.io`
4. Wait for DNS propagation (can take up to 24 hours)
5. Enable "Enforce HTTPS" in GitHub Pages settings

## 📱 Sections Overview

1. **Hero Section** - Introduction with CTA buttons
2. **Experience** - Timeline of professional experience
3. **Skills** - Technology stack organized by category
4. **Contact** - Contact information cards

## 🎯 Performance Tips

- The site uses web-safe fonts with Google Fonts fallback
- Navigation and CV downloads work with JavaScript disabled
- No external dependencies or frameworks
- Optimized for fast loading and smooth scrolling

## 📄 License

Feel free to use this template for your own portfolio. Attribution appreciated but not required.

## 🤝 Contributing

This is a personal portfolio, but feel free to fork and customize for your own use!

## 📧 Contact

- Email: saadzimat430@gmail.com
- Phone: +33 750 707 851
- Location: Paris, France

---

Built with ❤️ by Saad Zimat
