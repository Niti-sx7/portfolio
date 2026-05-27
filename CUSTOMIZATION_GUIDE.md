# Portfolio Customization Guide 🎨

This guide will help you customize your portfolio with your own content, branding, and videos.

## 📋 Quick Checklist

- [ ] Update email address in Contact section
- [ ] Update Instagram handle in Contact section
- [ ] Add portfolio videos (6+ recommended)
- [ ] Update testimonials with real client feedback
- [ ] Customize colors if desired
- [ ] Update Footer with your name
- [ ] Test on mobile and desktop
- [ ] Deploy to Vercel or your hosting

## 1️⃣ Contact Information

### Email Address
**File**: `src/components/sections/Contact.tsx`

```typescript
// Find this line (around line 10):
const emailAddress = 'your.email@gmail.com'; // ← Change this

// To:
const emailAddress = 'yourname@gmail.com';
```

### Instagram Handle
**File**: `src/components/sections/Contact.tsx`

```typescript
// Find this line (around line 11):
const instagramHandle = '@yourinsta'; // ← Change this

// To:
const instagramHandle = '@youractualhandle';
```

## 2️⃣ Portfolio Videos

### Step 1: Prepare Your Videos on YouTube
1. Upload your best video editing work to YouTube (or use existing videos)
2. Make them unlisted or public
3. Copy the video ID from the URL

   Example: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
   
   Video ID: `dQw4w9WgXcQ`

### Step 2: Create Thumbnail Images
1. Use screenshots or custom thumbnails
2. Recommended size: 800x600px
3. Upload to:
   - Cloudinary (free tier: 25MB storage)
   - Imgur
   - Your own hosting
   - Or use placeholder services during development

### Step 3: Add to Portfolio
**File**: `src/data/portfolio.ts`

```typescript
export const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: 'Your Video Title Here',
    category: 'reels', // Choose: 'reels' | 'short-form' | 'typography' | 'promotional' | 'motion-graphics'
    thumbnail: 'https://your-image-url.com/image.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // YouTube ID
    description: 'Brief description of your video work',
  },
  // Add more videos...
];
```

### Categories Explained
- **Reels**: Instagram/TikTok style short videos
- **Short-form**: YouTube Shorts, 15-60 second content
- **Typography**: Text-based motion graphics
- **Promotional**: Brand/product promotional videos
- **Motion Graphics**: Visual effects and animations

### Example Portfolio Entry
```typescript
{
  id: 2,
  title: 'Brand Ambassador Reel - Tech Startup',
  category: 'promotional',
  thumbnail: 'https://i.imgur.com/abc123.jpg',
  videoUrl: 'https://www.youtube.com/embed/abc123def456',
  description: 'Professional promotional video with voiceover sync and transitions',
}
```

## 3️⃣ Testimonials

### Update Client Reviews
**File**: `src/data/portfolio.ts`

```typescript
export const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: 'Client Name', // ← Your client's name
    role: 'Content Creator', // ← Their role
    company: 'Their Company', // ← Company name
    text: 'Your testimonial text here. Quote what they actually said about your work.', // ← The review
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', // Avatar (auto-generated)
    rating: 5, // 1-5 stars
  },
];
```

### Getting Client Feedback
1. Ask satisfied clients for testimonials
2. Request permission to share their name/company
3. Take screenshots of Google/Upwork reviews
4. Get WhatsApp or email testimonials
5. Add 3-5 testimonials for credibility

## 4️⃣ Color Customization (Optional)

### Nintendo Color Palette
**File**: `tailwind.config.js`

Current colors:
```javascript
colors: {
  nintendo: {
    red: '#E60012',
    blue: '#0064C8',
    yellow: '#FAB81E',
    white: '#FFFFFF',
    black: '#000000',
    lightgray: '#F5F5F5',
    darkgray: '#1A1A1A',
  },
}
```

### Change to Your Branding (Optional)
```javascript
// Example: Blue and Purple theme
colors: {
  nintendo: {
    red: '#7C3AED', // Purple
    blue: '#3B82F6', // Blue
    yellow: '#EC4899', // Pink
    // ... rest stays same
  },
}
```

### Where Colors Are Used
- Yellow: Main CTA buttons, highlights, accents
- Blue: Links, secondary buttons, hover states
- Red: Accent elements, gradients
- White/Gray: Text and backgrounds

## 5️⃣ Text Content Updates

### Page Title & Meta
**File**: `src/app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: 'Professional Video Editor | Portfolio', // ← Change this
  description: 'Add your unique description here', // ← Change this
};
```

### Hero Section
**File**: `src/components/sections/Hero.tsx`

Update headline and subheadline if desired (currently optimized, but you can change).

### About Section
**File**: `src/components/sections/About.tsx`

Update the bio paragraphs and highlights list to match your experience.

### Footer
**File**: `src/components/sections/Footer.tsx`

```typescript
<p className="text-gray-500 text-sm">
  © {new Date().getFullYear()} Your Name. All rights reserved. {/* ← Change name */}
</p>
```

## 6️⃣ Skills Section

### Edit Skills & Proficiency
**File**: `src/data/portfolio.ts`

```typescript
export const skillsData: Skill[] = [
  { name: 'Adobe Premiere Pro', icon: '🎬', level: 95 },
  // level: 0-100 (percentage)
];
```

### Available Skill Emojis
- 🎬 Video/Editing
- ✨ Effects/Graphics
- ⚡ Speed/Performance
- 🎵 Audio
- 🔤 Typography
- 🎨 Design
- 📱 Social Media
- 📲 Mobile

## 7️⃣ Deployment

### Option 1: Vercel (Recommended - Free)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Connect your GitHub repo
5. Click "Deploy"

### Option 2: Netlify
1. Build: `npm run build`
2. Connect your GitHub repo to Netlify
3. Auto-deploys on push

### Option 3: Self-Hosting
```bash
npm run build
npm run start
# Then upload to your server
```

## 8️⃣ SEO Optimization

### Add Keywords
**File**: `src/app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: 'Professional Video Editor | Portfolio',
  description: 'Freelance video editor specializing in short-form content...',
  keywords: 'video editor, freelance, reels, shorts, social media videos', // ← Add here
};
```

### Sitemap (Optional)
Create `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com</loc>
    <lastmod>2024-01-01</lastmod>
  </url>
</urlset>
```

## 9️⃣ Testing Checklist

Before deploying:
- [ ] View on mobile (iPhone, Android)
- [ ] Check all links work
- [ ] Test email button
- [ ] Click Instagram link
- [ ] Test all portfolio filters
- [ ] Click videos to open modal
- [ ] Test dark mode toggle
- [ ] Check spelling and grammar
- [ ] Load images appear
- [ ] Navigation is sticky

## 🔟 Performance Tips

1. **Optimize Thumbnails**: Compress images to <100KB each
2. **Use YouTube Embeds**: Faster than hosting videos directly
3. **Lazy Load Images**: Already enabled in Next.js
4. **Minify CSS**: Automatic in production
5. **Enable Caching**: Set on your hosting

## 🎯 Pro Tips

1. **Keep Portfolio Updated**: Add new work regularly
2. **Real Testimonials > Placeholder**: Get actual client feedback
3. **Professional Photos**: Use good quality thumbnails
4. **Mobile First**: Most visitors will use phones
5. **Fast Responses**: Quick reply to inquiries helps
6. **Show Process**: Consider adding "How I Work" section
7. **Links Matter**: Make contact info easy to find

## 🚀 Next Steps

1. [ ] Update all content
2. [ ] Test thoroughly on mobile
3. [ ] Get domain name (optional)
4. [ ] Deploy to Vercel
5. [ ] Share on social media
6. [ ] Collect client feedback
7. [ ] Update regularly with new work

## 💡 Common Customizations

### Remove Testimonials Temporarily
In `src/data/portfolio.ts`, comment out testimonialData or use empty array.

### Add More Portfolio Items
Just add more objects to the `portfolioData` array. No limit!

### Change Loading Screen Text
Edit the `messages` array in `src/components/LoadingScreen.tsx`.

### Adjust Animation Speeds
Look for `transition={{ duration: X }}` in components and change X value.

## 📞 Quick Links

- [YouTube Embed Guide](https://support.google.com/youtube/answer/171780)
- [Tailwind CSS Colors](https://tailwindcss.com/docs/customizing-colors)
- [Framer Motion Docs](https://www.framer.com/motion/)

---

**Need help? Refer to README.md or check the component files directly!** 🚀
