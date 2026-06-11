<div align="center">

<img width="120" height="120" alt="MHR Logo" src="./dist/midnightsun_logo.png" />

# MHR — Modern HRMS

**A comprehensive Human Resource Management System powered by Frappe & Gemini AI**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Frappe](https://img.shields.io/badge/Frappe-SDK-0089FF)](https://frappeframework.com)
[![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa)](https://web.dev/progressive-web-apps/)

</div>

---

## Overview

MHR is a modern, mobile-first HR management system built on top of [Frappe Framework](https://frappeframework.com). It provides a sleek React UI for managing the full employee lifecycle — from onboarding to exit — with an embedded Gemini AI assistant for HR queries.

## Features

| Module | Description |
|---|---|
| **Dashboard** | Real-time HR metrics and quick actions |
| **Onboarding** | Guided new-employee onboarding flow |
| **Attendance** | Mark and track daily attendance |
| **Leaves** | Apply and manage leave requests |
| **Payroll** | View payslips and salary details |
| **Performance** | Goal tracking and appraisal management |
| **Recruitment** | Job postings and applicant pipeline |
| **Documents** | Employee document vault |
| **Tasks** | Personal task management |
| **Exit Management** | Offboarding and clearance workflow |
| **AI Assistant** | Gemini-powered HR assistant (floating button) |

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS, Vite 6
- **Backend:** [Frappe Framework](https://frappeframework.com) via `frappe-react-sdk`
- **AI:** Google Gemini (`@google/genai`)
- **PWA:** `vite-plugin-pwa` + Workbox
- **Target Backend:** `https://midnightsun.in`

## Getting Started

### Prerequisites

- Node.js 18+
- A running Frappe instance (or access to `https://midnightsun.in`)
- A [Gemini API key](https://aistudio.google.com/app/apikey)

### Local Development

```bash
# 1. Clone the repo
git clone https://github.com/snehalsuk/midnightHRMS.git
cd midnightHRMS

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.local.example .env.local
# Add your GEMINI_API_KEY to .env.local

# 4. Start dev server
npm run dev
```

App runs at `http://localhost:3000`. API calls to `/api` are proxied to `https://midnightsun.in`.

### Build for Production

```bash
npm run build
npm run preview
```

## Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key for AI assistant |

Create `.env.local` in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

> **Note:** `.env.local` is git-ignored. Never commit API keys.

## Deployment

### Vercel

The app is deployed on Vercel. Set `GEMINI_API_KEY` as an environment variable in your Vercel project settings.

```bash
npm i -g vercel
vercel --prod
```

### Self-hosted

```bash
npm run build
# Serve the dist/ folder with any static file server (nginx, Caddy, etc.)
```

## Project Structure

```
mhr---modern-hrms/
├── App.tsx                 # Root component + routing
├── index.tsx               # Entry point
├── types.ts                # Shared TypeScript types
├── components/             # Feature components
│   ├── Dashboard.tsx
│   ├── Attendance.tsx
│   ├── Leaves.tsx
│   ├── Payroll.tsx
│   ├── Performance.tsx
│   ├── Recruitment.tsx
│   ├── ExitManagement.tsx
│   ├── Documents.tsx
│   ├── Tasks.tsx
│   ├── AiAssistant.tsx
│   └── ...
├── src/
│   ├── components/Generic/ # DocType list/form views
│   ├── config/navigation.ts
│   └── context/            # Theme + module context
├── services/               # API service layer
└── public/                 # Static assets
```

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Commit your changes
4. Push and open a PR

## License

MIT © [snehalsuk](https://github.com/snehalsuk)
