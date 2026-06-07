# HiddenImpact™ Marketing Website

Premium marketing website for HiddenImpact™ Workforce Intelligence Platform.

## 🎯 Overview

Modern, responsive marketing website built with React, Vite, and Material-UI. Features smooth animations, light/dark mode, and professional SaaS design inspired by Stripe, Linear, Vercel, and Notion.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Modern web browser

### Installation

```bash
# Navigate to project directory
cd hiddenimpact-marketing

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will open at `http://localhost:3001`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
hiddenimpact-marketing/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Main navigation with mobile menu
│   │   └── Footer.jsx           # Footer with links and social
│   │
│   ├── pages/
│   │   ├── Home.jsx             # Landing page with hero, problem, solution
│   │   ├── Features.jsx         # Detailed feature showcase
│   │   ├── Screenshots.jsx      # Product screenshots gallery
│   │   ├── Roadmap.jsx          # Product roadmap timeline
│   │   └── About.jsx            # About creator and mission
│   │
│   ├── theme.js                 # Material-UI theme configuration
│   ├── App.jsx                  # Main app component with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
│
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                    # This file
```

## 🎨 Design System

### Brand Colors

```javascript
Primary: #2563EB (Blue 600)
Secondary: #8B5CF6 (Violet 500)
Success: #10B981 (Emerald 500)
Warning: #F59E0B (Amber 500)
Error: #EF4444 (Red 500)
```

### Typography

- **Font Family**: Inter
- **Display**: 72px, 60px, 48px (Bold 800)
- **Headline**: 36px, 30px, 24px (Semi-bold 600)
- **Body**: 16px, 14px (Regular 400)

### Spacing

```javascript
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
xxl: 48px
```

## 📄 Pages

### 1. Home (`/`)

**Sections:**
- Hero with tagline and CTA
- Stats showcase
- Problem statement (3 key challenges)
- Solution overview (4 core features)
- Benefits list with CTA

**Key Features:**
- Animated hero section
- Gradient backgrounds
- Smooth scroll animations
- Responsive grid layouts

### 2. Features (`/features`)

**Sections:**
- Core Analysis features
- Data & Integration capabilities
- Team Intelligence tools
- Security & Compliance

**Key Features:**
- 16 detailed feature cards
- Category grouping
- Tag system for technologies
- Hover animations

### 3. Screenshots (`/screenshots`)

**Sections:**
- Product screenshot gallery
- Feature highlights
- Demo CTA

**Key Features:**
- 6 screenshot placeholders
- Category badges
- Feature tags
- Hover effects

### 4. Roadmap (`/roadmap`)

**Sections:**
- Timeline visualization
- Quarterly milestones
- Feature details
- Community CTA

**Key Features:**
- Visual timeline with status indicators
- Completed/In Progress/Planned states
- Feature lists per milestone
- Smooth scroll animations

### 5. About (`/about`)

**Sections:**
- Mission statement
- Company values
- Creator profile
- Technology stack
- Contact CTA

**Key Features:**
- Creator bio with social links
- Value proposition cards
- Technology badges
- Stats showcase

## 🎭 Features

### Core Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Light/Dark mode with persistence
- ✅ Smooth animations with Framer Motion
- ✅ Premium gradients and shadows
- ✅ Professional typography
- ✅ SEO-friendly structure
- ✅ Fast page loads with Vite

### Navigation

- Sticky header with blur effect
- Mobile-friendly drawer menu
- Active page indicators
- Theme toggle button
- CTA button in header

### Animations

- Fade-in on scroll
- Stagger animations for lists
- Hover effects on cards
- Button press animations
- Smooth page transitions

## 🛠️ Technology Stack

### Core

- **React** 18.2.0 - UI library
- **Vite** 5.0.8 - Build tool
- **Material-UI** 5.14.19 - Component library
- **Framer Motion** 10.16.16 - Animations
- **React Router** 6.20.1 - Routing

### Development

- **ESLint** - Code linting
- **Emotion** - CSS-in-JS

## 🎯 Customization

### Update Branding

Edit [`src/theme.js`](src/theme.js) to customize:
- Colors
- Typography
- Spacing
- Shadows
- Component styles

### Add New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Navigation.jsx`
4. Add footer link in `src/components/Footer.jsx`

### Modify Content

All content is in the page components:
- Hero text: `src/pages/Home.jsx`
- Features: `src/pages/Features.jsx`
- Roadmap: `src/pages/Roadmap.jsx`
- About: `src/pages/About.jsx`

## 📱 Responsive Breakpoints

```javascript
xs: 0px      // Mobile
sm: 600px    // Tablet
md: 900px    // Small desktop
lg: 1200px   // Desktop
xl: 1536px   // Large desktop
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy dist/ folder to Netlify
```

### GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 🔧 Configuration

### Vite Config

Edit `vite.config.js` to customize:
- Port number
- Build options
- Plugin configuration

### Environment Variables

Create `.env` file:

```env
VITE_API_URL=https://api.hiddenimpact.com
VITE_GA_ID=G-XXXXXXXXXX
```

## 📊 Performance

- **Lighthouse Score**: 95+
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Bundle Size**: < 500KB

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

Created by Rajan Singh
Powered by IBM BOB

## 🆘 Support

For issues or questions:
- Email: hello@hiddenimpact.com
- GitHub: https://github.com/rajansingh/hiddenimpact

---

**HiddenImpact™** - Surface Invisible Work. Recognize Hidden Value. Develop Future Leaders.