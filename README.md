# ⚡ NEOZ Energy — Futuristic Energy Drink Website

<div align="center">

![NEOZ Banner](https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=1200&h=400&fit=crop)

**A premium, futuristic energy drink brand website built with React, Three.js, and Framer Motion.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer-Motion-0055FF?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)

[🚀 Live Demo](#) · [🐛 Report Bug](#) · [✨ Request Feature](#)

</div>

---

## 📸 Screenshots

| Hero Section | Products Section |
|---|---|
| ![Hero](https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=350&fit=crop) | ![Products](https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=600&h=350&fit=crop) |

---

## ✨ Features

- 🥤 **Interactive 3D Energy Can** — Drag to rotate 360°, scroll to zoom, smooth floating animation
- 🎨 **Y2K Chrome Aesthetic** — Cyberpunk/Gaming dark theme with neon glow effects
- ⚡ **Smooth Animations** — Framer Motion scroll reveals, parallax effects, page transitions
- 🖱️ **Custom Cursor** — Glowing spotlight cursor effect that follows mouse
- 📱 **Fully Responsive** — Mobile, tablet, and desktop optimized
- 🌐 **Smooth Scrolling** — Ultra-smooth scroll via `@studio-freight/react-lenis`
- 🃏 **Glassmorphism Cards** — Product cards with 3D tilt hover effect
- ✨ **Particle Background** — Animated starfield background in hero section
- 📜 **Infinite Marquee** — Brand marquee strip with smooth scrolling animation
- 🔲 **Bento Grid Layout** — Animated benefits section with scroll reveal

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18 + TypeScript** | Core framework |
| **Vite 5** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **Three.js + R3F** | 3D energy can rendering |
| **@react-three/drei** | R3F helpers (OrbitControls, Environment, etc.) |
| **@studio-freight/react-lenis** | Smooth scrolling |
| **GSAP** | Advanced scroll animations |

---

## 📁 Project Structure

```
neoz-energy-website/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   └── EnergyCan.tsx       # Interactive 3D can component
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Navigation with smooth scroll links
│   │   │   └── Footer.tsx          # Footer with newsletter subscribe
│   │   ├── sections/
│   │   │   ├── Hero.tsx            # Hero with 3D can + animated text
│   │   │   ├── Marquee.tsx         # Brand partners infinite scroll
│   │   │   ├── Products.tsx        # Product cards with tilt effect
│   │   │   ├── Ingredients.tsx     # 3D ingredient icons section
│   │   │   ├── Benefits.tsx        # Bento grid benefits section
│   │   │   ├── PromoVideo.tsx      # Parallax video section
│   │   │   ├── Testimonials.tsx    # Glassmorphism testimonial slider
│   │   │   ├── Gallery.tsx         # Parallax image gallery
│   │   │   └── CTA.tsx             # Call to action section
│   │   └── ui/
│   │       ├── CustomCursor.tsx    # Glow cursor effect
│   │       └── ErrorBoundary.tsx   # Three.js error boundary
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:
- **Node.js** v18+ 
- **npm** v9+ or **yarn**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/neoz-energy-website.git

# 2. Navigate into the project
cd neoz-energy-website

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The site will be live at **http://localhost:5173** 🎉

### Build for Production

```bash
# Build
npm run build

# Preview production build
npm run preview
```

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "@react-three/fiber": "^8.0.0",
    "@react-three/drei": "^9.0.0",
    "three": "^0.160.0",
    "framer-motion": "^11.0.0",
    "@studio-freight/react-lenis": "^0.0.37",
    "gsap": "^3.12.0"
  },
  "devDependencies": {
    "@types/three": "^0.160.0",
    "@types/react": "^18.0.0",
    "typescript": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "vite": "^5.0.0"
  }
}
```

Install all at once:
```bash
npm install @react-three/fiber @react-three/drei three @types/three framer-motion @studio-freight/react-lenis gsap
```

---

## 🎨 Color Palette

| Color | Hex | Usage |
|---|---|---|
| 🟫 Background | `#0a0a1a` | Main background |
| 🔵 Electric Blue | `#00BFFF` | Primary accent |
| 🟢 Neon Green | `#39FF14` | Secondary accent |
| 🟣 Purple | `#8A2BE2` | Accent glow |
| 🩷 Hot Pink | `#FF1493` | Highlight |
| 🟠 Energy Orange | `#FF5F1F` | CTA elements |
| ⚪ Chrome | `#C0C0C0` | Text & borders |

---

## 🔤 Typography

| Font | Usage |
|---|---|
| **Orbitron** | Headings, buttons, logo |
| **Exo 2** | Body text, nav links |
| **Rajdhani** | Subheadings, labels |
| **Bebas Neue** | Stats, big numbers |

---

## 📱 Sections

1. **Navbar** — Logo, nav links, glowing BUY NOW button
2. **Hero** — Chrome heading, interactive 3D can, animated background
3. **Marquee** — Infinite brand scrolling strip
4. **Products** — 3 product cards with glassmorphism + tilt effect
5. **Ingredients** — Scroll reveal icons with descriptions
6. **Benefits** — Bento grid with animated cards
7. **Promo Video** — Parallax video with play button
8. **Testimonials** — Glassmorphism slider cards
9. **Gallery** — Parallax scrolling image grid
10. **CTA** — Glowing full-width call to action
11. **Footer** — Links, social icons, newsletter subscribe

---

## 🐛 Known Issues & Fixes

- **R3F Div namespace error** — Never place HTML elements inside `<Canvas>`. All HTML must be outside Canvas wrapper.
- **Custom cursor blocking clicks** — Ensure `pointer-events: none` on cursor overlay.
- **Canvas background** — Set `gl={{ alpha: true }}` and `style={{ background: 'transparent' }}` on Canvas.

---

## 🤝 Contributing

Pull requests are welcome!

```bash
# 1. Fork the project
# 2. Create your feature branch
git checkout -b feature/AmazingFeature

# 3. Commit your changes
git commit -m 'Add some AmazingFeature'

# 4. Push to the branch
git push origin feature/AmazingFeature

# 5. Open a Pull Request
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👤 Author

**Shashank Goyal**

[![GitHub](https://img.shields.io/badge/GitHub-Shashankteh-181717?style=for-the-badge&logo=github)](https://github.com/Shashankteh)

---

<div align="center">

Made with ❤️ and ⚡ by Shashank

**NEOZ — Next-Gen Energy for Next-Gen Humans**

</div>
