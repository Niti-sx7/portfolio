# Installation & Setup Guide 🚀

Complete step-by-step guide to get your portfolio running.

## Prerequisites

Before starting, make sure you have:
- **Node.js** 18 or higher ([Download](https://nodejs.org/))
- **npm**, **yarn**, or **pnpm** (comes with Node.js)
- A code editor (VS Code recommended)
- Terminal/Command Prompt access

### Check if Node.js is installed:
```bash
node --version
npm --version
```

## Step 1: Install Dependencies

Open terminal in your project folder and run:

```bash
npm install
```

This will install all required packages:
- ✅ Next.js 14
- ✅ React 18
- ✅ Framer Motion
- ✅ Tailwind CSS
- ✅ And more...

**Expected time**: 2-5 minutes (depending on internet)

## Step 2: Start Development Server

```bash
npm run dev
```

You should see:
```
> portfolio@1.0.0 dev
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.1s
```

## Step 3: Open in Browser

Click the link or go to: **http://localhost:3000**

You should see your portfolio loading with the Game Boy loading screen! 🎮

## Step 4: Customize Content

See [CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md) for detailed instructions.

### Quick edits:

**Change Email & Instagram:**
- Open: `src/components/sections/Contact.tsx`
- Find lines 10-11
- Replace with your info

**Add Portfolio Videos:**
- Open: `src/data/portfolio.ts`
- Add your YouTube video URLs
- Add thumbnail image URLs

**Update Testimonials:**
- Open: `src/data/portfolio.ts`
- Replace `testimonialData` array

## Step 5: Test Everything

Before deploying:

```bash
# Build for production
npm run build

# Test production build
npm run start
```

Then visit: http://localhost:3000

Should see:
- ✅ All sections load properly
- ✅ Animations work smoothly
- ✅ Images load
- ✅ Buttons respond
- ✅ Dark mode toggles
- ✅ Mobile looks good

## Step 6: Deploy

### Option A: Vercel (Easiest)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow prompts (login with GitHub/email)

4. Your site will be live in seconds!

### Option B: GitHub + Vercel UI

1. Create GitHub repo
2. Push code
3. Go to https://vercel.com
4. Click "New Project"
5. Connect your GitHub repo
6. Auto-deploys on every push

### Option C: Traditional Hosting

1. Build:
```bash
npm run build
```

2. Upload `.next` folder and `public` folder to server
3. Install Node.js on server
4. Run: `npm run start`

## Troubleshooting

### Port 3000 Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Dependencies Won't Install
```bash
# Clear cache and retry
rm -rf node_modules
npm cache clean --force
npm install
```

### Styles Look Broken
```bash
# Rebuild
npm run build
npm run dev
```

### Dark Mode Not Working
1. Clear browser storage (DevTools > Application > Clear Storage)
2. Refresh page

### Videos Not Showing
1. Check YouTube embed URL is correct
2. Make video public or unlisted
3. Test thumbnail URL is accessible

## 📁 Important Folders

```
portfolio/
├── src/
│   ├── app/          ← Pages go here
│   ├── components/   ← React components
│   ├── data/         ← Your portfolio data
│   ├── store/        ← State management
│   └── styles/       ← CSS & Tailwind
├── public/           ← Static files
├── package.json      ← Dependencies
└── tailwind.config.js ← Styling config
```

## 🔍 Where to Find Things

| What | Where |
|------|-------|
| Email/Instagram | `src/components/sections/Contact.tsx` |
| Portfolio Videos | `src/data/portfolio.ts` |
| Testimonials | `src/data/portfolio.ts` |
| Colors | `tailwind.config.js` |
| Animations | `src/components/sections/*.tsx` |
| Footer Text | `src/components/sections/Footer.tsx` |

## 💡 Development Tips

### Hot Reload
Changes auto-save while dev server runs. Just refresh browser.

### Check Syntax Errors
Open browser console (F12) to see errors.

### Responsive Design Testing
Press `F12` in browser and toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M).

### Speed Up Development
Use VS Code extensions:
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- Tailwind CSS IntelliSense

## ✅ Pre-Deployment Checklist

- [ ] Node.js 18+ installed
- [ ] `npm install` completed
- [ ] `npm run dev` works locally
- [ ] Updated email address
- [ ] Updated Instagram handle
- [ ] Added portfolio videos (min 3)
- [ ] Tested on mobile
- [ ] All links work
- [ ] Builds without errors (`npm run build`)
- [ ] Ready to deploy

## 📚 Learning Resources

If you want to learn more:

- **Next.js**: https://nextjs.org/learn
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

## 🆘 Need Help?

1. Check `README.md` for overview
2. See `CUSTOMIZATION_GUIDE.md` for specific changes
3. Look at component files directly (well-commented)
4. Check browser console for error messages

## 📞 Next Steps

After setup:
1. ✅ Customize content (see CUSTOMIZATION_GUIDE.md)
2. ✅ Test locally (`npm run dev`)
3. ✅ Deploy to Vercel
4. ✅ Share your portfolio URL!
5. ✅ Track inquiries and conversions

---

**You're all set! Your portfolio is ready to impress clients.** 🎬✨

Questions? Check the other documentation files or examine the component code - it's well-organized and easy to understand!
