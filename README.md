# 🧠 Vestibular AI - Demo Prototype

> **AI-powered symptom management for people living with vestibular disorders**

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8)](https://tailwindcss.com/)
[![Claude 4.5](https://img.shields.io/badge/Claude-4.5-orange)](https://www.anthropic.com/)

---

## ⚠️ IMPORTANT MEDICAL DISCLAIMER

**This is a research prototype and is NOT intended for clinical use.**

- Does NOT diagnose medical conditions
- Does NOT prescribe medications or treatments
- Does NOT replace professional medical advice
- Always consult with healthcare providers for medical decisions

---

## 🎯 Overview

Vestibular AI is a full-stack web application that combines daily symptom tracking with AI-powered insights to help people manage vestibular disorders. Built with real-world experience, every feature addresses actual challenges faced during recovery.

### The Problem

Millions suffer from vestibular disorders causing dizziness, balance issues, and visual sensitivity. Patients struggle to:
- Identify which triggers worsen symptoms
- Communicate patterns to clinicians effectively
- Test what actually helps
- Stay motivated during long recovery

### Our Solution

Daily symptom tracking + AI coaching + clinical integration = Better outcomes

---

## ✨ Features

### 🏠 Patient Experience

- **Daily Check-Ins**: Beautiful 3-step form with symptom sliders
- **AI Coach**: Real-time wellness suggestions from Claude Sonnet 4.5
- **Dashboard**: Trend visualization with Recharts
- **Pattern Recognition**: Identify your top triggers
- **Streak Tracking**: Gamification to maintain consistency

### 👨‍⚕️ Clinician View (B2B Demo)

- **Patient List**: Monitor multiple patients
- **Risk Assessment**: Automatic flagging of worsening symptoms
- **Trend Analysis**: Visual symptom progression
- **Export Reports**: Clinical documentation
- **Engagement Tracking**: Patient adherence metrics

### 🎨 Design & UX

- **Beautiful UI**: shadcn/ui components with smooth animations
- **Loading States**: Professional skeleton screens
- **Success Animations**: Delightful micro-interactions
- **Mobile-First**: Fully responsive design
- **Accessibility**: WCAG-compliant components

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Components** | shadcn/ui |
| **Charts** | Recharts |
| **AI Engine** | Anthropic Claude Sonnet 4.5 |
| **Storage** | localStorage (demo only) |
| **Deployment** | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Anthropic API key ([get one free](https://console.anthropic.com))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/vestibular-demo.git
cd vestibular-demo

# Install dependencies
npm install

# Set up environment variables
# Create .env.local and add:
ANTHROPIC_API_KEY=sk-ant-your-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Usage Guide

### For Patients

1. **Complete a Check-In**
   - Click "Try Demo Check-In"
   - Rate your symptoms (0-10 scale)
   - Select triggers from 12+ options
   - Add optional context (sleep, screen time, notes)

2. **Receive AI Coaching**
   - Get personalized wellness suggestions
   - Review pattern analysis
   - Suggested experiments to try

3. **View Your Dashboard**
   - Track symptom trends over time
   - See your current streak
   - Identify top triggers
   - Visualize progress

### For Clinicians (Demo)

1. **View Patient List** - Navigate to `/clinician`
2. **Analyze Patient Data** - Click any patient for detailed view
3. **Export Reports** - Download clinical summary

---

## 🏗️ Project Structure

```
vestibular-demo/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Landing page
│   │   ├── about/                   # About page
│   │   ├── checkin/                 # Check-in form
│   │   ├── coach/                   # AI coach response
│   │   ├── dashboard/               # Patient dashboard
│   │   ├── clinician/               # Clinician view
│   │   └── api/coach/generate/      # AI API route
│   ├── components/
│   │   ├── ui/                      # shadcn/ui components
│   │   └── loading/                 # Loading states
│   └── lib/utils.ts                 # Utilities
└── README.md
```

---

## 💰 Cost Analysis

### Demo Usage (30 days)

- **Next.js/Vercel**: $0 (free tier)
- **shadcn/ui/Tailwind**: $0 (open source)
- **Anthropic API**: ~$0.004 per AI generation

**Expected costs:**
- 1 check-in/day × 30 days = $0.12/month
- Buffer for testing = $1-5/month total

---

## 🚀 Deployment to Vercel

### Quick Deploy

1. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/yourusername/vestibular-demo.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variable: `ANTHROPIC_API_KEY`
   - Deploy!

3. **Your app will be live at:**
   `https://your-app-name.vercel.app`

---

## ✅ Testing Checklist

### Functionality
- [ ] Landing page loads correctly
- [ ] Check-in form (all 3 steps work)
- [ ] AI coach generates responses
- [ ] Dashboard shows charts correctly
- [ ] Clinician view displays patients
- [ ] Export report downloads

### UI/UX
- [ ] All animations smooth
- [ ] Loading states appear
- [ ] Mobile responsive
- [ ] No console errors

---

## 🐛 Known Limitations (Demo)

- **No Authentication**: Anyone can access everything
- **No Database**: Data lost on browser clear
- **No Multi-User**: Can't share between devices
- **Mock Clinician Data**: Hardcoded patients

### For Production
Would need: Authentication, PostgreSQL, WebSockets, HIPAA compliance

---

## 📈 7-Day Build Timeline

- **Day 1**: Setup + Landing Page
- **Day 2**: Check-In Form
- **Day 3**: AI Integration
- **Day 4**: Dashboard + Charts
- **Day 5**: Clinician View
- **Day 6**: Polish + Animations
- **Day 7**: Documentation + Deployment

---

## 👨‍💻 About the Founder

Built by someone with 6+ years of personal experience with vestibular disorders. Every feature solves a real problem encountered during recovery.

**Mission**: Help millions of people manage vestibular symptoms more effectively through AI + clinical expertise.

---

## 📄 License

MIT License - This is a demo prototype for educational purposes.

---

**Built with ❤️ for the vestibular community**

*This is a research prototype demonstrating the potential of AI-assisted symptom management. Not for clinical use.*
