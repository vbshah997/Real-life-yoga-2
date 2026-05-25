# 🧘 Real Life Yoga — Premium Website

> **Surat's most loved yoga & meditation center.**
> A world-class, cinematic, high-converting website for Real Life Yoga.

Built with React 18 + Vite + Tailwind CSS + Framer Motion.
Fully deployable to **GitHub + Vercel in under 5 minutes**.

---

## ✨ Features

- 🎨 **Cinematic design** — deep navy + gold luxury aesthetic
- 📖 **Book-style page flip** transitions between sections
- 🧘 **Premium SVG lotus logo** built into the brand
- 📍 **4 branches** with maps, addresses, and click-to-call
- ⭐ **8 real testimonials** auto-rotating carousel
- 📅 **High-converting booking form** with WhatsApp integration
- 📱 **Mobile-first** with sticky bottom Call / WhatsApp / Book bar
- 🚀 **SEO-optimized** with Open Graph + Twitter cards
- 💬 **Floating WhatsApp button** always visible

---

## 🚀 Quick Start — Local Preview

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# → Open http://localhost:5173
```

That's it. Site is live locally.

---

## 📤 Deploy to GitHub + Vercel (5 minutes total)

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Real Life Yoga website launch 🙏"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/real-life-yoga.git
git push -u origin main
```

### Step 2 — Deploy on Vercel

1. Go to **[vercel.com](https://vercel.com)** and sign in with GitHub
2. Click **"Add New → Project"**
3. Import your `real-life-yoga` repo
4. Framework Preset: **Vite** (auto-detected)
5. Click **"Deploy"**
6. ✅ **Site goes live in 60 seconds** at `your-project.vercel.app`

### Step 3 — Add Custom Domain (Optional)

In Vercel project → **Settings → Domains**:
- Add `reallifeyoga.in`
- Point your DNS A record to Vercel (instructions auto-generated)
- HTTPS enabled automatically

---

## 📁 Project Structure

```
real-life-yoga/
├── index.html              # SEO meta + Google Fonts
├── package.json            # Dependencies
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json             # Vercel rewrite rules
└── src/
    ├── main.jsx
    ├── App.jsx             # Main app with page-flip
    ├── index.css           # Tailwind + custom animations
    └── components/
        ├── Navbar.jsx       # Sticky nav + mobile menu
        ├── Logo.jsx         # SVG lotus logo
        ├── Hero.jsx         # Cinematic fullscreen hero
        ├── OurStory.jsx     # 3-chapter brand story
        ├── Programs.jsx     # 6 programs with modals
        ├── Results.jsx      # Stats + transformations
        ├── Testimonials.jsx # Auto-rotating carousel
        ├── Branches.jsx     # 4 branches with maps
        ├── SocialMedia.jsx  # Instagram/YouTube/Facebook
        ├── BookingForm.jsx  # Free trial form
        ├── Footer.jsx       # Footer
        └── WhatsAppButton.jsx
```

---

## 🎨 Design System

**Colors:**
- Navy `#0a0f1e` (primary dark)
- Gold `#c8922a` (accent)
- Gold Light `#e8b84b` (highlights)
- Ivory `#f5f0e8` (light text)
- Forest `#1a3a2a` (secondary sections)

**Typography:**
- Headings: **Cormorant Garamond** (elegant serif)
- Body: **DM Sans** (clean sans-serif)

---

## 📞 Contact Info (All Branches)

| Branch | Address |
|--------|---------|
| **Adajan (HQ)** | Opp. Sachidanand Madhvanand, Kalpana Chawla Marg, Karan Park, Adajan, Surat — 395009 |
| **City Light** | 16, Ashirwad Villa Society, New City Light Rd, City Light, Surat — 395007 |
| **Katargam** | Vadla Circle, Gajera Rd, Near Laxmi Residency, Katargam, Surat — 395004 |
| **Pandesara** | Terrace Floor, Above Tuli Hospital, Pandesara, Surat — 394221 |

**Universal Phone/WhatsApp:** +91 99799 82229

**Social:**
- Instagram: [@reallife_yoga](https://www.instagram.com/reallife_yoga/)
- YouTube: [@reallifeyoga](https://www.youtube.com/@reallifeyoga)
- Facebook: [Real Life Yoga Adajan](https://www.facebook.com/RealLifeYogaAdajan/)

---

## 🔧 Customization

### Change phone number
Find & replace `99799 82229` and `919979982229` across all files.

### Update branch addresses
Edit `src/components/Branches.jsx` and `src/components/Footer.jsx`.

### Update testimonials
Edit the `testimonials` array in `src/components/Testimonials.jsx`.

### Add new programs
Edit the `programs` array in `src/components/Programs.jsx`.

### Change colors
Edit `tailwind.config.js` under `theme.extend.colors`.

---

## 🙏 Built With Love

Made in Surat, Gujarat 🇮🇳

**"યોગ: કર્મસુ કૌશલમ્"** — Yoga is excellence in action.

© 2025 Real Life Yoga. All rights reserved.
