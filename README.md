# Aastha Gaudani - Portfolio Website

A modern, animated portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. This single-page application showcases my experience, projects, skills, education, and provides a way to get in touch.

## 🚀 Live Demo

[Add your deployed URL here after deployment]

## ✨ Features

- **Modern Design**: Clean, professional aesthetic with dark theme and purple/blue gradients
- **Smooth Animations**: Framer Motion animations throughout for engaging user experience
- **Responsive**: Mobile-first design that works on all devices
- **Single Page Application**: Smooth scroll navigation between sections
- **Contact Form**: Integrated with Formspree for easy contact
- **Easy to Update**: All content stored in JSON files for simple editing
- **Performance Optimized**: Fast loading with Vite and optimized assets
- **SEO Friendly**: Proper meta tags and semantic HTML

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Form Handling**: Formspree
- **Smooth Scrolling**: React Scroll

## 📁 Project Structure

```
portfolio-website/
├── public/
│   └── favicon.svg          # Website favicon
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.jsx       # Navigation bar with smooth scroll
│   │   ├── Hero.jsx         # Landing section
│   │   ├── About.jsx        # About me section
│   │   ├── Experience.jsx   # Work experience timeline
│   │   ├── Projects.jsx     # Projects showcase
│   │   ├── Skills.jsx       # Skills and technologies
│   │   ├── Education.jsx    # Education details
│   │   ├── Contact.jsx      # Contact form and info
│   │   └── ScrollToTop.jsx  # Scroll to top button
│   ├── data/                # Content data (JSON files)
│   │   ├── personal-info.json
│   │   ├── experience.json
│   │   ├── projects.json
│   │   ├── skills.json
│   │   └── education.json
│   ├── config/
│   │   └── contact.js       # Formspree configuration
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (or navigate to the project directory)
   ```bash
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Formspree** (for contact form)
   - Go to [formspree.io](https://formspree.io) and sign up for free
   - Create a new form
   - Copy your form ID
   - Open `src/config/contact.js`
   - Replace `YOUR_FORMSPREE_ID_HERE` with your actual form ID

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173`
   - Your portfolio should be running!

## ✏️ Editing Content

All content is stored in JSON files in the `src/data/` directory for easy editing:

### Personal Information
Edit `src/data/personal-info.json`:
```json
{
  "name": "Your Name",
  "tagline": "Your Tagline",
  "bio": "Your bio...",
  "contact": {
    "email": "your.email@example.com",
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername"
  }
}
```

### Experience
Edit `src/data/experience.json` - Add/remove/modify work experiences:
```json
[
  {
    "id": 1,
    "title": "Job Title",
    "company": "Company Name",
    "location": "Location",
    "duration": "Month Year – Present",
    "description": ["Bullet point 1", "Bullet point 2"],
    "technologies": ["Tech1", "Tech2"]
  }
]
```

### Projects
Edit `src/data/projects.json` - Add your projects:
```json
[
  {
    "id": 1,
    "title": "Project Name",
    "description": "Short description",
    "highlights": ["Feature 1", "Feature 2"],
    "technologies": ["Tech1", "Tech2"],
    "githubUrl": "https://github.com/yourusername/project",
    "liveUrl": "https://project-demo.com"
  }
]
```

### Skills
Edit `src/data/skills.json` - Organize your skills by category

### Education
Edit `src/data/education.json` - Add your educational background

## 📧 Setting Up Formspree

1. Go to [https://formspree.io](https://formspree.io)
2. Sign up for a free account
3. Create a new form
4. Copy your form ID (it looks like: `xyzabc12`)
5. Open `src/config/contact.js`
6. Replace `YOUR_FORMSPREE_ID_HERE` with your form ID:
   ```javascript
   export const FORMSPREE_ID = 'xyzabc12';
   ```
7. Save the file
8. The contact form will now send emails to you!

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Your site will be live in minutes!

3. **Custom Domain** (Optional)
   - In Vercel dashboard, go to your project
   - Click "Settings" → "Domains"
   - Add your custom domain
   - Follow the DNS configuration instructions

### Deploy to Netlify

1. **Build your project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository for automatic deployments

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update `package.json`**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Add base in `vite.config.js`**
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Animations
Modify animation speeds and effects in component files or `tailwind.config.js`

### Layout
All components are in `src/components/` - edit them to customize layout

## 📱 Sections

- **Hero**: Landing page with animated introduction
- **About**: Personal bio and interests
- **Experience**: Work history timeline
- **Projects**: Showcase of projects with expandable details
- **Skills**: Categorized technical skills
- **Education**: Academic background
- **Contact**: Contact form and social links

## 🐛 Troubleshooting

### Contact form not working
- Make sure you've set up your Formspree ID in `src/config/contact.js`
- Check browser console for errors
- Verify your Formspree account is active

### Animations not smooth
- Check if hardware acceleration is enabled in your browser
- Try reducing animation complexity in component files

### Build errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Contact

Aastha Gaudani
- Email: gaudaniaastha@gmail.com
- GitHub: [Add your GitHub URL]
- LinkedIn: [Add your LinkedIn URL]

---

**Built with ❤️ using React, Vite, Tailwind CSS, and Framer Motion**
