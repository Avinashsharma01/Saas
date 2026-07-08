# Syntra Business OS — Interactive Strategy Explorer Dashboard

Syntra is a global Business Operating System (Business OS) designed to consolidate core business functions—accounting, inventory, CRM, HR, and compliance—into a single, unified database core. This repository hosts the interactive, investor-ready React client dashboard detailing the comprehensive strategic blueprint and operational layouts for the business.

---

## 🚀 Key Features

* **McKinsey-Grade Strategy Navigator:** Real-time metrics tracking Syntra's target parameters, including TAM, SAM, SOM, and CAGR forecasting logs.
* **Interactive 24-Vertical Explorer:** In-depth customer research profiles detailing workflows, legacy stacks, operational frustrations, and AI targets for 24 sectors.
* **18-Module Product Spec Editor:** Deep-dive cards into Syntra's modular applications, linking to dedicated technical specification pages containing database schemas, target metrics, and release strategies.
* **Interactive Unit-Economics Sandbox:** Dynamic slider-controlled calculator allowing users to model custom Average Contract Values (ACV), active SME customer volume, and profit margins to simulate live ARR and MRR outputs.
* **Active Themes Context Switcher:** Custom context themes permitting users to toggle accent states (`Classic Blue`, `Sleek Green`, `Cyber Cyan`) on the fly.
* **Full Responsive Support:** Mobile-first designs, glassmorphism panel interfaces, and scrollbar layouts.

---

## 🛠️ Technology Stack

* **Core Framework:** React 19
* **Build System:** Vite 8.1 (Fast HMR compilation)
* **Styling Engine:** Tailwind CSS v4.3 (Leveraging direct `@tailwindcss/vite` compiling pipeline)
* **Client-Side Routing:** React Router v7
* **Icon Set:** Lucide React

---

## 📂 Directory Structure

```text
/home/avinash-sharma/Desktop/Saas/
├── index.html                   # Customized metadata & SEO tags
├── package.json                 # Project dependencies & build scripts
├── vite.config.js               # Tailwind CSS v4 compiler config
└── src/
    ├── main.jsx                 # Client entry point
    ├── App.jsx                  # Route orchestrator & layout boundary
    ├── App.css                  # Custom scrollbars, glassmorphism selectors
    ├── index.css                # Base Tailwind directives
    ├── context/
    │   └── ThemeContext.jsx     # Shared state for accent color themes
    ├── components/
    │   ├── Header.jsx           # Global metrics pane & theme controls
    │   ├── Sidebar.jsx          # Category-sorted route links
    │   └── Footer.jsx           # Strategic copyright notes
    ├── data/
    │   ├── blueprint.js         # Unified strategic dataset
    │   └── productDetails.js    # SQL DDL schemas and specifications for 18 modules
    └── pages/
        ├── Overview.jsx         # Executive summary & strategic thesis
        ├── MarketResearch.jsx   # TAM/SAM opportunity scorecards
        ├── CustomerWorkflows.jsx# Vertical research selector
        ├── ProductEcosystem.jsx # Filterable module grid with detail routing
        ├── ProductDetails.jsx   # Dynamic page explaining product operations
        ├── NamingStrategy.jsx   # Brand naming logic
        ├── WebsiteStrategy.jsx  # Sitemap conversion goals
        ├── LandingPage.jsx      # Copywriting sandbox preview
        ├── UIUXDesign.jsx       # Branding swatches and wireframe plans
        ├── TechnicalArchitecture.jsx # Multi-tenant gateway flows
        ├── AISuites.jsx         # AI capability matrices
        ├── Financials.jsx       # Year targets and units calculator
        ├── SuccessProbability.jsx # ARR milestone probability meters
        ├── GoToMarket.jsx       # Acquisition loops (10 to 10k+ clients)
        ├── Risks.jsx            # 100 strategic failure mitigations
        └── InvestorReadiness.jsx# VC investment evaluation metrics
```

---

## 💻 Local Installation & Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Local Development Server:**
   ```bash
   npm run dev
   ```
   *The application will launch on your local host (usually `http://localhost:5173/` or `http://localhost:5174/`).*

3. **Verify Production Bundle Build:**
   ```bash
   npm run build
   ```
   *Compiles code using Vite into static HTML/CSS chunks under `/dist` in under 600ms.*
