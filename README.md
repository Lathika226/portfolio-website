# 🎨 Professional Developer Portfolio

> **A premium, high-impact portfolio built to stand out to MNCs and engineering managers.**

Designed and developed by **Lathika Baddam**  
Powered by React + Vite + Tailwind CSS 🚀

---

## ✨ Features

- 🌓 **Dark / Light Mode Toggle** — Fluid theme switching persisted via localStorage.
- 📱 **Fully Responsive Layout** — Optimized for mobile, tablet, and desktop screens.
- 🛠 **Interactive Project Filter** — Dynamically sort projects by Web Dev, Open Source, etc.
- 📈 **GSSoC 2026 Focus** — Dedicated sections tracking open-source contribution metrics.
- 🏆 **Certifications Showcase** — Grid of professional certifications with direct verification links.
- ⚡ **Lightning Fast** — Bootstrapped with Vite for instant loading and Hot Module Replacement (HMR).

---

## 🛠 Tech Stack

- **React 19** — User interface components
- **Vite** — Build tool and dev server
- **Tailwind CSS 3** — Utility-first responsive styling
- **React Icons** — Material, Feather, and FontAwesome icons

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your computer.

### Installation

1. Navigate to the project directory:
   ```bash
   cd portfolio-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📂 Project Structure

```
src/
├── components/          # Reusable UI panels
│   ├── About.jsx        # Biography and focus area pillars
│   ├── Certifications.jsx
│   ├── Contact.jsx      # Footer + contact CTAs
│   ├── Hero.jsx         # Dynamic introduction
│   ├── Navbar.jsx       # Sticky header + Dark Mode switch
│   ├── OpenSource.jsx   # GSSoC contribution indicators
│   ├── Projects.jsx     # Filterable project grids
│   └── Skills.jsx       # Custom proficiency meters
├── config/
│   └── portfolioData.js # Single source of truth for portfolio info
├── App.jsx              # Application logic and layout frame
├── index.css            # Tailwind directives and customized animations
└── main.jsx             # React entry point
```

---

## ☁️ Deployment

This project is configured to run on Vercel with zero setup.

1. Create a new repository on GitHub and push this code.
2. Go to [Vercel](https://vercel.com/new).
3. Connect your GitHub account and import this repository.
4. Vercel will automatically detect Vite. Click **Deploy**. ✅

---

## 📄 License

MIT © Lathika Baddam
