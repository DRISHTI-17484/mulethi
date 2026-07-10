# Mulethi Restaurant Website - Deployment Guide

## Overview
This is a production-ready, premium restaurant website built with Next.js, React, Tailwind CSS, and Framer Motion. The website is optimized for desktop, tablet, and mobile devices and can be deployed to Vercel with zero configuration.

## Project Structure

```
mulethi-restaurant/
├── app/
│   ├── layout.tsx           # Root layout with metadata and SEO
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles and Tailwind directives
├── components/
│   └── MulethlRestaurant.jsx   # Main restaurant component (move mulethi-restaurant.jsx here)
├── public/                  # Static assets (images, fonts)
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── next.config.js          # Next.js configuration
└── .gitignore             # Git ignore file
```

## Quick Start - Local Development

### 1. Setup
```bash
# Create a new Next.js project
npx create-next-app@latest mulethi-restaurant --typescript --tailwind

# Navigate to project
cd mulethi-restaurant

# Install dependencies
npm install
npm install framer-motion lucide-react
```

### 2. File Organization
1. Replace `app/layout.tsx` with the provided `app-layout.tsx` content
2. Replace `app/page.tsx` with the provided `app-page.tsx` content
3. Replace `globals.css` with the provided `globals.css` content
4. Create `components/MulethlRestaurant.jsx` and paste the `mulethi-restaurant.jsx` content
5. Copy `tailwind.config.js`, `postcss.config.js`, and `next.config.js` to project root

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the website.

## Deployment to Vercel

### Step 1: Push to GitHub
```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Mulethi Restaurant Website"

# Add remote repository
git remote add origin https://github.com/yourusername/mulethi-restaurant.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up or login with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

Your website will be live in minutes!

## Key Features

### ✨ Performance Optimized
- Next.js Image optimization
- Automatic code splitting
- Lazy loading components
- Optimized font loading
- CSS-in-JS minification

### 🎨 Premium Design
- Responsive grid layout
- Smooth Framer Motion animations
- Glass morphism effects
- Premium color palette (#295135, #D4AF37, #C96B35)
- Professional typography (Playfair Display + Poppins)

### 📱 Fully Responsive
- Mobile-first design
- Tablet optimization
- Desktop refinement
- Touch-friendly interactions

### ♿ Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance
- Reduced motion preferences

### 📊 SEO Optimized
- Meta tags and descriptions
- Open Graph tags
- Structured data (Local Business schema)
- Sitemap support
- Mobile-friendly

### 🔧 Easy to Update
- Menu data organized in `menuData` object
- Simple component structure
- Clean CSS organization
- Well-commented code

## Customization Guide

### Update Restaurant Information
Edit the following in `components/MulethlRestaurant.jsx`:

```javascript
// Phone Number
href="tel:+919711049282"

// WhatsApp Link
href="https://wa.me/919711049282?text=Hello%20Mulethi%20Restaurant..."

// Google Maps
href="https://maps.app.goo.gl/MrXdfDDRoQjEGynu7"

// Address
"Shalimar Garden, Delhi"
```

### Update Menu Items
The menu is stored in the `menuData` object:

```javascript
const menuData = {
  'Category Name': [
    { 
      name: 'Dish Name',
      description: 'Dish description',
      price: 250,
      veg: true 
    },
    // Add more items...
  ],
  // Add more categories...
};
```

### Change Colors
Update Tailwind config in `tailwind.config.js`:

```javascript
colors: {
  'forest-green': '#295135',      // Primary
  'luxury-gold': '#D4AF37',        // Secondary
  'terracotta': '#C96B35',         // Accent
  'warm-ivory': '#FFFDF8',         // Background
  'dark-bg': '#1C1C1C',           // Dark sections
}
```

### Update Fonts
Google Fonts are loaded in `app-layout.tsx`. Change the font family URL to use different fonts.

## Performance Optimization

### Image Optimization
```javascript
// Use Next.js Image component
import Image from 'next/image';

<Image 
  src="/image.jpg" 
  alt="Description"
  width={800}
  height={600}
  priority={true}  // For above-fold images
/>
```

### Font Loading
Fonts are loaded in `globals.css` with `display=swap` for optimal performance.

### CSS Purging
Tailwind CSS automatically purges unused styles in production build.

## Environment Variables

Create `.env.local` for sensitive data:

```env
NEXT_PUBLIC_PHONE=+919711049282
NEXT_PUBLIC_LOCATION=Shalimar Garden
NEXT_PUBLIC_GOOGLE_MAPS_URL=https://maps.app.goo.gl/MrXdfDDRoQjEGynu7
```

## Analytics Setup

Add Google Analytics in `app-layout.tsx`:

```javascript
// Replace GA_ID with your Google Analytics ID
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

## SEO Meta Tags

Update metadata in `app-layout.tsx`:

```javascript
export const metadata: Metadata = {
  title: 'Your Restaurant Name',
  description: 'Your restaurant description',
  keywords: 'keyword1, keyword2, keyword3',
  // ... other meta tags
};
```

## Vercel Deployment Configuration

### Environment Variables in Vercel
1. Go to Vercel Project Settings
2. Navigate to "Environment Variables"
3. Add any environment variables needed

### Custom Domain
1. In Vercel dashboard, go to Settings > Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### Performance Monitoring
- Vercel automatically provides Core Web Vitals
- Check Performance tab in Vercel dashboard

## Maintenance

### Regular Updates
- Update menu items regularly
- Keep contact information current
- Update opening hours seasonally

### Backup
- Keep git repository updated
- Regular backups of menu data

### Monitoring
- Check Vercel Analytics dashboard
- Monitor Core Web Vitals
- Review error logs

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Images Not Loading
- Ensure image URLs are correct
- Check image dimensions
- Verify `next.config.js` image domains

### Styles Not Applying
```bash
# Rebuild Tailwind CSS
npm run build
# Clear browser cache (Ctrl+Shift+Del)
```

### Deploy Issues
- Check Vercel build logs
- Ensure all dependencies are in `package.json`
- Verify environment variables

## Production Checklist

- [ ] Update all contact information
- [ ] Add real images to public folder
- [ ] Update menu with exact prices
- [ ] Test all links and forms
- [ ] Optimize images for web
- [ ] Set up Google Analytics
- [ ] Add custom domain
- [ ] Configure email notifications
- [ ] Test mobile responsiveness
- [ ] Verify page load speed

## Support & Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vercel Docs](https://vercel.com/docs)

## Performance Metrics (Target)

- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3.5s

## License & Usage

This website template is created specifically for Mulethi Restaurant. Customize and deploy as needed.

---

**Last Updated:** July 2024
**Version:** 1.0.0
