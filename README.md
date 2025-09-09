<<<<<<< HEAD
# portofolio
=======
# 🛡️ Cybersecurity & AI Engineer Portfolio

A modern, responsive portfolio website built with Next.js, featuring 3D elements, cyberpunk aesthetics, and smooth animations. Designed specifically for cybersecurity professionals and AI engineers.

![Portfolio Preview](https://via.placeholder.com/800x400/0a0a0a/00ff88?text=Cybersecurity+%26+AI+Portfolio)

## ✨ Features

- **3D Interactive Elements** - Three.js/React Three Fiber integration
- **Cyberpunk Design** - Dark theme with neon accents and futuristic UI
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **Responsive Design** - Mobile-first approach with perfect cross-device compatibility
- **Performance Optimized** - Built with Next.js 14 and modern React patterns
- **SEO Ready** - Optimized meta tags and structured data
- **Accessibility** - WCAG compliant and keyboard navigation support

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Three Fiber** - Three.js for React
- **Lucide React** - Modern icon library

### 3D & Animations
- **Three.js** - 3D graphics library
- **@react-three/drei** - Useful helpers for React Three Fiber
- **@react-three/postprocessing** - Post-processing effects

### Deployment
- **Vercel** - Optimized for Next.js deployment
- **Custom Domain** - Ready for your professional domain

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn package manager

### Clone & Install
```bash
# Clone the repository
git clone https://github.com/yourusername/cybersec-ai-portfolio.git

# Navigate to project directory
cd cybersec-ai-portfolio

# Install dependencies
npm install
```

### Environment Setup
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_CONTACT_EMAIL=your.email@example.com
```

### Development
```bash
# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Build & Deploy
```bash
# Build for production
npm run build

# Start production server locally
npm start
```

## 📁 Project Structure

```
cybersec-ai-portfolio/
├── app/
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── AboutSection.tsx     # About section with stats
│   ├── CertificationsSection.tsx  # Certifications showcase
│   ├── ContactSection.tsx   # Contact form & info
│   ├── ExperienceSection.tsx # Professional experience
│   ├── Footer.tsx          # Footer with links
│   ├── HeroSection.tsx     # Hero with 3D elements
│   ├── Navigation.tsx      # Responsive navigation
│   ├── ProjectsSection.tsx # Featured projects
│   └── SkillsSection.tsx   # Skills & technologies
├── public/
│   └── [static assets]
├── package.json
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── vercel.json            # Vercel deployment config
```

## 🎨 Customization

### Personal Information
1. **Update content** in each component file
2. **Replace placeholder data** with your information
3. **Add your images** to the public directory
4. **Update social links** in Navigation and Footer components

### Colors & Theme
Modify the cyber color palette in `tailwind.config.js`:
```javascript
colors: {
  cyber: {
    bg: '#0a0a0a',
    secondary: '#111111',
    accent: '#00ff88',      // Your primary accent
    blue: '#00d4ff',        // Secondary accent
    purple: '#8b5cf6',      // Tertiary accent
    // Add more colors as needed
  }
}
```

### 3D Elements
Customize 3D components in the HeroSection:
- Modify `AnimatedSphere` properties
- Adjust lighting and materials
- Add more 3D objects as needed

### Animations
Fine-tune animations in individual components:
- Adjust timing and easing in Framer Motion configs
- Modify intersection observer thresholds
- Customize hover and tap effects

## 🚀 Deployment to Vercel

### Quick Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/import/project?template=https://github.com/yourusername/cybersec-ai-portfolio)

### Manual Deployment
1. **Push to GitHub** - Commit your customized portfolio
2. **Connect to Vercel** - Link your GitHub repository
3. **Configure Domain** - Add your custom domain
4. **Deploy** - Automatic deployments on every push

### Environment Variables
Set these in your Vercel dashboard:
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for excellent UX
- **Bundle Size**: Minimal with code splitting
- **3D Performance**: Optimized rendering with proper LOD

## 🔧 Development Tips

### Performance Optimization
- Use `next/dynamic` for heavy 3D components
- Implement proper image optimization
- Leverage Vercel's automatic optimizations

### SEO Best Practices
- Update meta tags in `layout.tsx`
- Add structured data for rich snippets
- Implement proper heading hierarchy

### Accessibility
- Ensure color contrast meets WCAG standards
- Add proper ARIA labels
- Test keyboard navigation
- Include alt text for images

## 📝 Content Guidelines

### Professional Sections
- **Hero**: Compelling introduction with your unique value proposition
- **About**: Personal story and technical expertise
- **Skills**: Comprehensive technical skills with proficiency levels
- **Experience**: Detailed work history with quantifiable achievements
- **Projects**: Showcase 4-6 best projects with demos/code links
- **Certifications**: Industry certifications and credentials
- **Contact**: Multiple ways to connect + availability

### Writing Tips
- Use action verbs and quantifiable metrics
- Focus on security and AI achievements
- Include relevant keywords for your field
- Keep descriptions concise but impactful

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License. Feel free to use it for your personal portfolio.

## 🆘 Support

Need help customizing your portfolio?
- Open an issue on GitHub
- Check existing issues and discussions
- Review the documentation thoroughly

## 🌟 Showcase

If you use this template for your portfolio, I'd love to see it! Share your site and I'll consider featuring it in the showcase section.

---

**Built with ❤️ for cybersecurity professionals and AI engineers** 
>>>>>>> 484882b (Initial commit portofolio)
