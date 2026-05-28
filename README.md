# Finora AI — React.js + Vite

Finora AI is a modern AI-powered multilingual accounting and finance management platform inspired by Sage and QuickBooks.

This project is built using React.js and Vite with a premium SaaS UI/UX, AI-powered financial tools, offline support, multilingual capabilities, and enterprise-level dashboard features.

The platform is designed for:

* Businesses
* Freelancers
* Startups
* Students
* Financial teams
* Accountants

Finora AI combines:

* Smart accounting
* Expense tracking
* AI financial insights
* Invoicing
* Payroll
* Analytics
* Inventory management
* AI chatbot assistance
* Offline-first functionality

---

## TECH STACK

Frontend:

* React.js
* Vite
* Tailwind CSS
* Framer Motion
* React Router DOM
* Zustand / Context API
* React Query
* Recharts
* Axios
* i18next
* react-i18next
* Lucide React Icons

Backend:

* Node.js
* Express.js
* MongoDB / PostgreSQL
* JWT Authentication
* OpenAI API Integration
* Socket.io

---

## MAIN FEATURES

### AI-Powered Accounting

* Smart expense tracking
* AI-generated financial insights
* Intelligent budgeting recommendations
* Automated categorization

### Multilingual Support

Supports:

* English
* French
* Kinyarwanda

The entire website dynamically changes language instantly.

### Offline-First Experience

* Progressive Web App (PWA)
* Offline transaction saving
* Cached dashboard access
* Automatic sync when online

### AI Finance Assistant

Integrated ChatGPT-powered assistant that:

* Speaks English, French, and Kinyarwanda
* Explains financial reports
* Helps with accounting tasks
* Provides budgeting advice
* Answers finance questions

### Modern Dashboard

Includes:

* Expense analytics
* Income tracking
* Savings goals
* Interactive charts
* Financial reports
* Smart notifications

### Authentication System

* Login
* Registration
* Forgot Password
* JWT Authentication
* Protected Routes
* Session Management

---

## UI/UX DESIGN

Inspired by:

* Sage
* QuickBooks
* Stripe
* Linear
* Vercel
* Notion
* Apple fintech interfaces

Design Features:

* Glassmorphism
* Smooth animations
* Dark/light mode
* Premium SaaS aesthetic
* Responsive mobile design
* Futuristic dashboard layouts

---

## PROJECT STRUCTURE

src/
├── assets/
├── components/
├── pages/
├── dashboard/
├── chatbot/
├── layouts/
├── routes/
├── hooks/
├── store/
├── services/
├── i18n/
├── animations/
├── utils/
├── offline/
├── context/

---

## GETTING STARTED

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production app:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## REQUIRED PACKAGES

Install required packages:

```bash
npm install react-router-dom framer-motion axios recharts lucide-react react-hot-toast zustand react-query i18next react-i18next
```

Install Tailwind CSS:

```bash
npm install -D tailwindcss postcss autoprefixer
```

Initialize Tailwind:

```bash
npx tailwindcss init -p
```

---

## PWA & OFFLINE SUPPORT

Install PWA plugin:

```bash
npm install vite-plugin-pwa
```

Features:

* Offline caching
* Installable app
* Background syncing
* Service workers

---

## AI CHATBOT SETUP

Install OpenAI package:

```bash
npm install openai
```

Create `.env` file:

```env
VITE_OPENAI_API_KEY=your_openai_api_key
```

The AI chatbot supports:

* English
* French
* Kinyarwanda
* Voice interaction
* Financial assistance
* Smart recommendations

---

## MULTILINGUAL SUPPORT

Translation files:

src/i18n/
├── en.json
├── fr.json
└── rw.json

Features:

* Dynamic translations
* Persistent language selection
* Animated language switcher
* Mobile support

---

## DESIGN GOAL

Finora AI aims to become:

* A next-generation accounting platform
* An AI-powered financial assistant
* A multilingual fintech ecosystem
* A modern alternative to Sage and QuickBooks

The platform focuses heavily on:

* User-friendly experience
* AI automation
* Accessibility
* Premium UI/UX
* Modern SaaS design
* Smooth animations
* Enterprise-level architecture

---

## FUTURE FEATURES

Planned upgrades:

* OCR receipt scanning
* AI invoice generation
* Voice finance assistant
* Blockchain payment integration
* Advanced forecasting
* Team collaboration
* Real-time accounting sync
* Mobile app support

---

## LICENSE

This project is built for educational, portfolio, and startup MVP purposes.
