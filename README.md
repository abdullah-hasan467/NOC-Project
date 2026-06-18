# ISP NOC Command Center Pro

A production-ready, enterprise-grade Network Operation Center (NOC) dashboard for ISP engineers.

## Features

- **Multi-Vendor OLT Management** — VSOL, BDCOM, C-DATA, ECOM, HSGQ, DBC, CoreLink
- **Dashboard** — Real-time KPIs, ONU trends, traffic charts, PON utilization
- **MikroTik Command Center** — 40+ RouterOS commands organized by category
- **Network Tools** — ONU, MAC, VLAN, PPPoE, DHCP, GPON, PON command generators
- **CLI Terminal Simulator** — Practice commands safely
- **GPON Documentation** — Comprehensive reference library
- **Favorites & Recent Commands** — Persistent via LocalStorage
- **Engineer Notes** — Save and manage notes
- **Dark/Light Theme** — Glassmorphism + cyber design
- **Animated Particle Background** — Network nodes visualization

## Tech Stack

- React 18 + TypeScript
- Vite 5
- React Router DOM v6
- Tailwind CSS v3
- Recharts (charts)
- Zustand (state management)
- React Hot Toast (notifications)
- Lucide React (icons)
- LocalStorage (persistence)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/         # Sidebar, Navbar, Footer, MainLayout
│   └── ui/             # CopyButton, FavoriteButton, AnimatedCounter, ParticleBackground
├── data/
│   ├── commands.ts         # OLT vendor commands
│   ├── dashboardData.ts    # Dashboard KPIs and chart data
│   ├── documentation.ts    # GPON documentation content
│   └── mikrotikCommands.ts # MikroTik RouterOS commands
├── pages/
│   ├── Dashboard.tsx
│   ├── VendorPage.tsx
│   ├── MikroTikPage.tsx
│   ├── Documentation.tsx
│   ├── Favorites.tsx
│   ├── RecentCommands.tsx
│   ├── Notes.tsx
│   ├── Terminal.tsx
│   ├── Settings.tsx
│   └── tools/
│       ├── OnuTools.tsx
│       ├── MacTools.tsx
│       ├── VlanTools.tsx
│       ├── PppoeTools.tsx
│       ├── DhcpTools.tsx
│       ├── GponTools.tsx
│       └── PonTools.tsx
├── store/
│   └── appStore.ts     # Zustand store
└── App.tsx
```

## Sidebar Navigation

| Section | Pages |
|---------|-------|
| Main | Dashboard |
| OLT Vendors | VSOL, BDCOM, C-DATA, ECOM, HSGQ, DBC, CoreLink |
| Tools | GPON, ONU, PON, VLAN, MAC, PPPoE, DHCP, MikroTik |
| Management | Favorites, Recent, Notes, Documentation, Terminal, Settings |
