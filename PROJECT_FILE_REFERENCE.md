# Project File Reference 📚

Complete guide to all project files and their purposes.

## 📋 Configuration Files

### `package.json`
- Project dependencies
- NPM scripts (dev, build, start)
- Project metadata

**Key Scripts**:
```json
{
  "dev": "npm run dev",        // Start development server
  "build": "npm run build",    // Build for production
  "start": "npm run start",    // Run production build
  "lint": "npm run lint"       // Check code quality
}
```

### `tailwind.config.js`
- Tailwind CSS configuration
- Custom colors (Nintendo palette)
- Custom animations
- Theme extensions

**Edit here for**:
- Color scheme changes
- Animation speeds
- Font families
- New shadow effects

### `tsconfig.json`
- TypeScript configuration
- Path aliases (@/ = src/)
- Compiler settings

### `next.config.js`
- Next.js configuration
- Image optimization
- Build settings

### `postcss.config.js`
- PostCSS plugins
- Tailwind CSS integration
- Autoprefixer settings

### `.env.example`
- Environment variable template
- Shows what variables exist
- **Don't edit this** - copy to `.env.local`

### `.env.local` (Create this)
- Your actual environment variables
- **Never commit** to git
- Contains: email, Instagram handle

**Create by copying**:
```bash
cp .env.example .env.local
```

Then edit with your values.

### `.gitignore`
- Files to exclude from git
- Includes: node_modules, .next, .env.local
- Add files here that shouldn't be committed

---

## 📁 Source Code (`src/`)

### `src/app/`

#### `layout.tsx`
- Root layout component
- Page metadata (title, description)
- ThemeProvider wrapper
- Imports global CSS

**Edit for**:
- Site title
- Meta description
- SEO metadata

#### `page.tsx`
- Main homepage
- Imports all sections
- Loading screen logic
- Combines everything into one page

**Edit for**:
- Show/hide sections
- Change page structure

### `src/components/`

#### `Navigation.tsx`
- Sticky navigation bar
- Theme toggle button
- Sound toggle button
- Mobile menu
- Logo and nav links

**Edit for**:
- Change logo text
- Modify nav links
- Styling changes

#### `LoadingScreen.tsx`
- Game Boy style loading animation
- Appears on first load
- Loading messages rotation
- Animated progress bar

**Edit for**:
- Change loading messages
- Adjust animation timing
- Change loading screen design

### `src/components/providers/`

#### `ThemeProvider.tsx`
- Theme context provider
- Dark mode toggle logic
- Local storage persistence
- Applies dark class to HTML

**Handles**:
- Light/dark mode state
- Saves theme preference
- Initializes on mount

### `src/components/sections/`

#### `Hero.tsx`
- Main hero/landing section
- Bold headline
- CTA button
- Animated particles background
- Scroll-to-portfolio button

**Edit for**:
- Headline text
- Subheadline
- CTA button text
- Particle effects

#### `Portfolio.tsx`
- Portfolio gallery section
- Category filters
- Filterable grid
- Modal trigger logic

**Edit for**:
- Filter categories
- Grid layout
- Section title

#### `About.tsx`
- About me section
- Professional bio
- Highlights with checkmarks
- Floating animated elements

**Edit for**:
- Bio text
- Highlights list
- Visual styling

#### `Skills.tsx`
- Skills display section
- Animated skill cards
- Progress bars
- Skill emojis and levels

**Edit for**:
- Skill names
- Proficiency levels
- Skill emojis
- Pro tip text

#### `Testimonials.tsx`
- Client testimonials section
- Star ratings
- Avatar images
- CTA to contact

**Edit for**:
- Testimonials
- Client names/roles
- Company names

#### `Contact.tsx`
- Contact section
- Email card with copy button
- Instagram card
- Contact info display
- Response time info

**Edit for**:
- Your email
- Your Instagram handle
- Response time text
- Button colors

#### `Footer.tsx`
- Website footer
- Copyright info
- Back to top button
- Branding

**Edit for**:
- Your name
- Year (auto-updated)
- Footer text

### `src/components/portfolio/`

#### `PortfolioCard.tsx`
- Individual portfolio item card
- Hover overlay with play button
- Category badge
- Image and title display

**Used by**: Portfolio.tsx
**Edit for**: Card styling, hover effects

#### `VideoModal.tsx`
- Video preview modal/lightbox
- Closes on background click
- Shows video info
- YouTube embed

**Used by**: Portfolio.tsx (on card click)
**Edit for**: Modal styling, video layout

---

## 📊 Data Files (`src/data/`)

### `portfolio.ts`
- All portfolio gallery items
- Skill definitions
- Testimonial data
- TypeScript interfaces

**Contains**:
```typescript
- portfolioData[]     // Your 6 portfolio videos
- skillsData[]        // Your 8 skills
- testimonialData[]   // Your 3 testimonials
```

**This is where you add**:
- Video URLs
- Testimonials
- Skills
- Descriptions

---

## 🎨 Styling (`src/styles/`)

### `globals.css`
- Global CSS styles
- Tailwind imports
- Custom animations
- Gaming-specific styles
- Nintendo button styles
- CSS classes (`.nintendo-btn`, `.glow-text`, etc.)

**Contains**:
- Button styling
- Loading screen styles
- Animation definitions
- Responsive utilities
- Dark mode transitions

---

## 📦 State Management (`src/store/`)

### `theme.ts`
- Zustand store for theme
- isDark state
- soundEnabled state
- toggleTheme function
- toggleSound function

**Used by**:
- Navigation (theme toggle)
- ThemeProvider (applies theme)
- Any component needing dark mode

---

## 📄 Documentation Files

### `README.md` ⭐
- Project overview
- Features list
- Technology stack
- Quick start
- Deployment options
- Project structure
- Browser support

**Read for**: General overview, deployment info

### `GETTING_STARTED.md`
- Quick start guide
- Documentation overview
- Key files to edit
- Deployment quick links
- FAQ

**Read first**: Best entry point for new users

### `INSTALLATION_GUIDE.md`
- Step-by-step setup
- Prerequisites check
- Detailed installation
- Local testing
- Troubleshooting
- Development tips

**Read for**: Setting up on your computer

### `CUSTOMIZATION_GUIDE.md`
- Edit contact info
- Add portfolio videos
- Update testimonials
- Change colors
- Update text content
- Performance tips
- Common customizations

**Read for**: Making the portfolio yours

### `PROJECT_FILE_REFERENCE.md`
- This file!
- Explains all files
- What to edit where
- File purposes

---

## 🗂️ Public Files (`public/`)

Store static assets here:
- Favicon
- Logo image (if needed)
- Other static files

Currently empty (using placeholders), but you can add:
- `favicon.ico` - Browser tab icon
- `sitemap.xml` - For SEO
- Robot images for loading screen

---

## 📋 How to Use This Reference

### "How do I add my portfolio videos?"
→ See `src/data/portfolio.ts` → portfolioData array

### "How do I change the site colors?"
→ See `tailwind.config.js` → colors.nintendo section

### "How do I update my email?"
→ See `src/components/sections/Contact.tsx` → emailAddress variable

### "How do I add testimonials?"
→ See `src/data/portfolio.ts` → testimonialData array

### "How do I change the hero headline?"
→ See `src/components/sections/Hero.tsx` → h1 text

### "Where are animations defined?"
→ See `src/styles/globals.css` and individual component files

### "How do I add a new section?"
→ Create new component in `src/components/sections/`
→ Import in `src/app/page.tsx`
→ Add to render

### "How do I change theme colors?"
→ See `tailwind.config.js` → colors section

### "Where do I configure TypeScript?"
→ See `tsconfig.json`

---

## 🔄 Edit Flow

**Most Common Edits** (in order of frequency):

1. **Add Videos** → `src/data/portfolio.ts`
2. **Update Contact** → `src/components/sections/Contact.tsx`
3. **Add Testimonials** → `src/data/portfolio.ts`
4. **Change Colors** → `tailwind.config.js`
5. **Update Text** → Individual component files
6. **Change Animations** → Component files or `src/styles/globals.css`

---

## 🚀 Build Process

```
npm run dev   →  Starts development server on :3000
npm run build →  Creates optimized production build
npm run start →  Runs production build locally
```

Files created by build:
- `.next/` - Compiled Next.js
- Static assets optimized
- Ready for deployment

---

## 📱 Responsive Breakpoints (Tailwind)

Used throughout components:
- `sm`: 640px (tablet)
- `md`: 768px (landscape tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large desktop)

Example in components:
```jsx
// Stacks on mobile, 2 columns on tablet, 3 on desktop
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
```

---

## 🎯 Priority Files to Understand

1. **Start here**: `GETTING_STARTED.md` (you are reading the reference for this)
2. **Setup**: `INSTALLATION_GUIDE.md`
3. **Customize**: `CUSTOMIZATION_GUIDE.md`
4. **Code files**:
   - `src/data/portfolio.ts` (your content)
   - `src/components/sections/Contact.tsx` (your contact info)
   - `tailwind.config.js` (styling)

---

## 🎨 File Organization Philosophy

```
src/
├── app/              ← Pages & layouts
├── components/       ← Reusable UI components
│   ├── sections/    ← Full page sections
│   ├── portfolio/   ← Portfolio-specific components
│   ├── providers/   ← Context providers
│   └── Navigation   ← Shared components
├── data/            ← Static data (no database)
├── store/           ← State management
└── styles/          ← Global styles
```

**Benefits**:
- Easy to find things
- Clear separation of concerns
- Scalable structure
- Reusable components

---

## ✅ File Checklist

When customizing, you'll likely edit:
- [ ] `src/data/portfolio.ts` - Add videos & testimonials
- [ ] `src/components/sections/Contact.tsx` - Email & Instagram
- [ ] `src/components/sections/Footer.tsx` - Your name
- [ ] `tailwind.config.js` - Colors (if desired)
- [ ] `.env.local` - Environment variables
- [ ] `src/app/layout.tsx` - Site title & description

When deploying, you need:
- [ ] All content updated
- [ ] Tested locally (`npm run dev`)
- [ ] Build succeeds (`npm run build`)
- [ ] Mobile looks good
- [ ] Links work

---

## 🆘 File Not Found?

Run this to see all files:
```bash
# On Windows
dir /s

# On Mac/Linux
find . -type f -name "*.tsx" -o -name "*.ts" -o -name "*.json"
```

Or use VS Code's file search (Ctrl+P / Cmd+P).

---

## 📞 Quick Links for Editing

| Task | File | Line |
|------|------|------|
| Change email | `src/components/sections/Contact.tsx` | ~10 |
| Change Instagram | `src/components/sections/Contact.tsx` | ~11 |
| Add portfolio videos | `src/data/portfolio.ts` | ~15 |
| Add testimonials | `src/data/portfolio.ts` | ~60 |
| Change site title | `src/app/layout.tsx` | ~5 |
| Change colors | `tailwind.config.js` | ~18 |
| Update hero headline | `src/components/sections/Hero.tsx` | ~55 |
| Update footer | `src/components/sections/Footer.tsx` | ~25 |

---

**Happy editing!** 🚀

For detailed instructions on any file, see:
- `CUSTOMIZATION_GUIDE.md` - How to change things
- `README.md` - General information
- Individual component files - They're well-commented!
