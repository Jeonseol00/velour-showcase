# VELOUR — Cinematic WebGL Luxury Landing Page

> **A bespoke, high-fidelity luxury perfume brand showcase built with zero-dependency custom GLSL shaders, scroll-driven 3D camera orchestration, and cinematic entry animations.**

![Astro](https://img.shields.io/badge/Astro_6-FF5D01?style=for-the-badge&logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js_r184-000000?style=for-the-badge&logo=three.js&logoColor=white)
![GLSL](https://img.shields.io/badge/Custom_GLSL-5586A4?style=for-the-badge&logo=opengl&logoColor=white)

---

## ✨ Key Features

### 🎬 Cinematic Entry Sequence ("The Ignition Sequence")
- **Branded Preloader**: VELOUR logo with breathing golden aura and organic progress bar
- **Golden Flash**: Cinematic hard-cut transition (radial gradient burst)
- **The Cinematic Rush**: Sigmoid S-curve camera approach from extreme distance — slow → FAST → slow
- **Staggered UI Reveal**: Blur-to-sharp text animation with zoom-settle

### 🔮 Custom Shader Engine ("Obsidian Glass")
- **Zero FBO Dependencies**: All visual effects computed in vertex/fragment shaders
- **SmokedGlassMaterial**: 5-layer compositing — fresnel glow, vertical gradient, animated iridescence, dual specular, golden rim
- **CinematicFog**: Spherical BackSide fog with simplex noise and scroll-synchronized Z-axis blending
- **100% Hardware Agnostic**: No environment maps, no frame buffer objects

### 🎮 Interactive 3D Experience
- **7-Segment Camera Path**: Scroll-driven orbital camera with mouse parallax
- **Olfactory Oracle**: Interactive quiz that triggers real-time 3D color shifts via Nano Stores
- **Synesthesia Engine**: Text sentiment → color mapping → WebGL uniform bridging

### 🏗️ Architecture
- **Astro 6** (Static SSG) + **React 19** (Interactive Islands)
- **React Three Fiber 9** + **@react-three/drei**
- **Nano Stores** for HTML DOM ↔ WebGL state synchronization
- **Node.js 22.12.0** (enforced via `.nvmrc`)

---

## 🏛️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Astro SSG Layer                       │
│  ┌─────────┐  ┌──────────┐  ┌───────────┐              │
│  │ Navbar  │  │   Hero   │  │ Collection│  ...sections  │
│  └─────────┘  └──────────┘  └───────────┘              │
│         ↕ Nano Stores (isEngineReady, synesthesiaColor) │
├─────────────────────────────────────────────────────────┤
│                  React Three Fiber                       │
│  ┌──────────────┐  ┌───────────────┐  ┌──────────────┐ │
│  │ CameraRig    │  │ PerfumeBottle │  │ CinematicFog │ │
│  │ (sigmoid     │  │ (SmokedGlass  │  │ (spherical   │ │
│  │  S-curve)    │  │  + InnerCore) │  │  BackSide)   │ │
│  └──────────────┘  └───────────────┘  └──────────────┘ │
│  ┌──────────────┐  ┌───────────────┐                    │
│  │ GoldenDust   │  │ DirectLighting│                    │
│  │ (instanced)  │  │ (5-light rig) │                    │
│  └──────────────┘  └───────────────┘                    │
├─────────────────────────────────────────────────────────┤
│              Custom GLSL Shader Layer                    │
│  Vertex: fresnel, world-space normals, UV mapping       │
│  Fragment: multi-layer compositing, simplex noise,      │
│           gradient blending, specular simulation         │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 Cinematic Timeline

| Time | Event |
|------|-------|
| 0.0s | Black void. VELOUR logo breathes with golden aura |
| 0.0 - 1.0s | Camera at z=38, barely visible speck of light |
| 1.0 - 2.0s | Progress fills to 100%. Camera begins creeping forward |
| 2.0s | ⚡ **GOLDEN FLASH** — cinematic hard cut |
| 2.0 - 2.8s | 🚀 **THE RUSH** — camera at peak sigmoid acceleration |
| 2.8 - 3.2s | Camera decelerates, settles at hero position |
| 3.2 - 4.0s | "V E L O U R" appears letter-by-letter (blur → sharp) |
| 5.0s | "Scroll to explore" fades in. User takes control |

---

## ⚠️ Showcase Notice

> **This is a showcase/sample repository.** Proprietary GLSL shader algorithms, camera choreography implementations, and particle system code have been redacted. Architecture documentation and component structure are fully visible to demonstrate engineering methodology.
>
> For licensing or collaboration inquiries, please open an issue.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| SSG | Astro 6.1 | Zero-JS static pages with island hydration |
| UI | React 19 | Interactive component islands |
| 3D | Three.js r184 | WebGL rendering engine |
| 3D Framework | React Three Fiber 9 | Declarative Three.js |
| Shaders | Custom GLSL | Bespoke material system |
| State | Nano Stores | Cross-framework reactive state |
| Animation | CSS Keyframes + RAF | GPU-accelerated motion |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── CinematicScene.jsx      # 3D engine (shaders redacted)
│   ├── CinematicPreloader.jsx  # Ignition sequence (redacted)
│   ├── OlfactoryOracle.jsx     # Interactive quiz
│   ├── Navbar.astro            # Navigation
│   ├── Hero.astro              # Hero section
│   ├── Collection.astro        # Product grid
│   ├── BrandStory.astro        # Story section
│   ├── ScentAnatomy.astro      # Craft section
│   ├── Testimonials.astro      # Reviews
│   └── Footer.astro            # Footer
├── layouts/
│   └── Layout.astro            # Base layout
├── pages/
│   └── index.astro             # Main page
├── store/
│   └── synesthesiaStore.ts     # Nano Stores state
├── styles/
│   ├── global.css              # Design tokens + animations
│   ├── components.css          # Component styles
│   └── animations.css          # Motion library
└── lib/
    └── constants.ts            # Product/testimonial data
```

---

## 👤 Author

**Engineered by [@Jeonseol00](https://github.com/Jeonseol00)**

*Open for premium web development commissions.*

---

## 📄 License

This showcase code is provided for portfolio/demonstration purposes only. The proprietary shader algorithms and animation systems are not licensed for commercial use without explicit permission.
