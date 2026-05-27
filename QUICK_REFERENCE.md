# Quick Reference Card 🎯

Bookmark this for quick lookups!

## 🚀 Common Commands

```bash
npm install              # Install dependencies (run first!)
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Run production build
npm run lint             # Check code quality
```

## 📍 Quick Edit Locations

| Change | File | Find |
|--------|------|------|
| Email | `src/components/sections/Contact.tsx` | `emailAddress = ` |
| Instagram | `src/components/sections/Contact.tsx` | `instagramHandle = ` |
| Portfolio Videos | `src/data/portfolio.ts` | `portfolioData = ` |
| Skills | `src/data/portfolio.ts` | `skillsData = ` |
| Testimonials | `src/data/portfolio.ts` | `testimonialData = ` |
| Site Title | `src/app/layout.tsx` | `title: ` |
| Colors | `tailwind.config.js` | `colors: {` |
| Hero Headline | `src/components/sections/Hero.tsx` | `<h1>` |

## 🎨 Color Codes

```
Yellow   #FAB81E  (Main button, highlights)
Blue     #0064C8  (Links, secondary)
Red      #E60012  (Accents)
White    #FFFFFF  (Light backgrounds)
Black    #000000  (Dark backgrounds)
```

## 🔗 Port Info

- **Development**: http://localhost:3000
- **Alt port**: `npm run dev -- -p 3001`

## 📁 Key Folders

```
src/
├── app/           ← Pages
├── components/    ← React components
├── data/          ← Portfolio, skills, testimonials
├── store/         ← State (theme, sound)
└── styles/        ← CSS & Tailwind
```

## ✅ Before Deploy

- [ ] `npm run build` succeeds
- [ ] Tested on phone
- [ ] Email updated
- [ ] Instagram updated
- [ ] Videos added
- [ ] No console errors

## 🌐 Deployment

**Vercel** (fastest):
```bash
npm i -g vercel
vercel
```

**GitHub + Vercel UI**: Connect repo at vercel.com

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `GETTING_STARTED.md` | Start here! |
| `INSTALLATION_GUIDE.md` | Setup steps |
| `CUSTOMIZATION_GUIDE.md` | Make it yours |
| `PROJECT_FILE_REFERENCE.md` | All files explained |
| `README.md` | Full overview |

## 🎓 Key Concepts

- **Dark Mode**: Toggle in navbar, saved to localStorage
- **Animations**: Framer Motion, smooth transitions
- **Responsive**: Mobile-first design, 3 breakpoints
- **Portfolio Data**: All in `src/data/portfolio.ts`
- **Sections**: Each in `src/components/sections/`

## 🚨 Troubleshooting

```bash
# Clear and reinstall
rm -rf node_modules .next
npm install
npm run dev

# Port already in use
npm run dev -- -p 3001

# Clear browser cache
# Ctrl+Shift+Del (or Cmd+Shift+Delete)
# Then refresh page
```

## 💡 Pro Tips

1. **YouTube URLs**: Add `/embed/VIDEO_ID` to convert
2. **Images**: Keep under 100KB
3. **Mobile**: Test on real device
4. **Testimonials**: Get real client feedback
5. **Updates**: Add new work weekly

## 📞 Need Help?

1. Check `GETTING_STARTED.md`
2. See `CUSTOMIZATION_GUIDE.md`
3. Look at component code (well-commented)
4. Check browser console (F12)

## 🎬 Next Actions

1. ✅ Read `GETTING_STARTED.md`
2. ✅ Follow `INSTALLATION_GUIDE.md`
3. ✅ Use `CUSTOMIZATION_GUIDE.md`
4. ✅ Deploy with `npm run build`
5. ✅ Share your portfolio!

---

**Save this page or print it for quick reference!** 📌
