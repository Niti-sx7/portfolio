# Video Editor Portfolio 🎬

A premium, Nintendo-inspired personal portfolio website for freelance video editors. Built with Next.js, React, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Modern, Premium Design**: Clean and professional layout with gaming aesthetics
- **Nintendo-Inspired Theme**: Yellow, blue, and white color palette with playful UI elements
- **Fully Responsive**: Mobile, tablet, and desktop optimized
- **Smooth Animations**: Framer Motion animations for engaging interactions
- **Interactive Portfolio Gallery**: Category filters and lightbox video previews
- **Dark/Light Mode Toggle**: Theme switcher with persistent storage
- **Sound Effects Toggle**: Gaming experience enhancement
- **Loading Screen**: Retro Game Boy-style loading animation
- **SEO Optimized**: Meta tags and structured data
- **Fast Performance**: Optimized for speed and accessibility

## 🎯 Sections

1. **Hero** - Bold headline and CTA button
2. **Portfolio** - Filterable gallery with video previews
3. **About** - Professional bio and highlights
4. **Skills** - Animated skill cards with progress bars
5. **Testimonials** - Client reviews and ratings
6. **Contact** - Email and Instagram contact options
7. **Footer** - Navigation and copyright

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm installed

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and replace with your:
   - Email address
   - Instagram handle

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Email and Instagram
Edit these sections in [src/components/sections/Contact.tsx](src/components/sections/Contact.tsx):
```typescript
const emailAddress = 'your.email@gmail.com'; // Replace with your email
const instagramHandle = '@yourinsta'; // Replace with your Instagram handle
```

### Portfolio Items
Add your video portfolio to [src/data/portfolio.ts](src/data/portfolio.ts):
```typescript
export const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: 'Your Video Title',
    category: 'reels', // or 'short-form', 'typography', 'promotional', 'motion-graphics'
    thumbnail: 'YOUR_IMAGE_URL',
    videoUrl: 'YOUTUBE_EMBED_URL',
    description: 'Your description here',
  },
  // Add more items...
];
```

### Colors
Customize the Nintendo-inspired color scheme in [tailwind.config.js](tailwind.config.js):
```javascript
colors: {
  nintendo: {
    red: '#E60012',
    blue: '#0064C8',
    yellow: '#FAB81E',
    // ... add more colors
  },
}
```

### Text Content
- **Hero**: Edit [src/components/sections/Hero.tsx](src/components/sections/Hero.tsx)
- **About**: Edit [src/components/sections/About.tsx](src/components/sections/About.tsx)
- **Skills**: Edit [src/data/portfolio.ts](src/data/portfolio.ts) - `skillsData` array
- **Testimonials**: Edit [src/data/portfolio.ts](src/data/portfolio.ts) - `testimonialData` array

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Main page
├── components/
│   ├── Navigation.tsx      # Sticky navigation with theme toggle
│   ├── LoadingScreen.tsx   # Game Boy loading animation
│   ├── providers/
│   │   └── ThemeProvider.tsx # Theme and sound context
│   ├── portfolio/
│   │   ├── PortfolioCard.tsx # Individual portfolio item
│   │   └── VideoModal.tsx    # Video preview modal
│   └── sections/
│       ├── Hero.tsx
│       ├── Portfolio.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Testimonials.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── data/
│   └── portfolio.ts        # Portfolio, skills, testimonials data
├── store/
│   └── theme.ts            # Zustand theme store
└── styles/
    └── globals.css         # Global styles and Tailwind
```

## 🎬 Getting Your Video URLs

### YouTube Embeds
Get the embed code from YouTube:
1. Click "Share" on any YouTube video
2. Click "Embed"
3. Copy the URL from `src="..."` part

Example: `https://www.youtube.com/embed/dQw4w9WgXcQ`

### Thumbnail Images
Use services like:
- Your own image hosting
- Placeholder services (during development)
- Cloudinary, Imgur, or similar CDN

## 🌙 Features Guide

### Dark/Light Mode
- Click the sun/moon icon in the navigation
- Theme is saved to local storage

### Sound Effects Toggle
- Click the speaker icon in the navigation
- Currently shows the toggle (implement sound effects as desired)

### Portfolio Filtering
- Click category buttons to filter projects
- Smooth animations between categories

### Responsive Design
- Automatically adapts to all screen sizes
- Optimized touch interactions on mobile

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel at [vercel.com](https://vercel.com)
3. One-click deployment

### Other Platforms
```bash
npm run build
npm run start
```

## 🎓 Technologies Used

- **Next.js 14**: React framework
- **React 18**: UI library
- **Tailwind CSS**: Utility-first CSS
- **Framer Motion**: Animation library
- **Zustand**: State management
- **React Icons**: Icon library

## 📝 License

This template is free to use for personal projects. Feel free to modify and customize as needed.

## 💡 Tips for Success

1. **Use High-Quality Thumbnails**: Make your portfolio visually striking
2. **Embed Real Videos**: Use YouTube embeds for faster loading
3. **Update Content Regularly**: Keep testimonials and portfolio fresh
4. **Optimize for Mobile**: Test on real devices
5. **Add Subtle Animations**: Enhance user experience without overdoing it
6. **Use Your Real Email**: Make contact easy
7. **Follow Up Quickly**: Respond to inquiries fast

## 🆘 Troubleshooting

### Styles Not Loading
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Videos Not Showing
- Verify YouTube URLs are correct format
- Check for CORS issues
- Ensure thumbnails are accessible

### Dark Mode Not Working
- Clear browser local storage
- Check browser console for errors
- Verify ThemeProvider is in layout

## 📞 Support

For questions or issues, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Ready to wow your clients? Let's create some amazing content!** 🎬✨
