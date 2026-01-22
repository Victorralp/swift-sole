# SwiftSole

A sneaker-focused platform with a dark-themed, high-tech aesthetic. Track releases, monitor restocks, and stay updated with the latest sneaker news.

## Features

- Real-time release tracking
- Live restock notifications
- Latest sneaker news and updates
- Newsletter subscription
- Responsive dark-themed design
- High-tech aesthetic with smooth animations

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Zustand** - State management
- **Firebase** - Backend and database (Firestore)

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx      - Fixed navigation with logo and links
│   │   └── Footer.jsx      - Multi-column footer
│   ├── sections/
│   │   ├── Hero.jsx         - Full-width hero section
│   │   ├── Features.jsx     - Feature cards showcase
│   │   ├── UpcomingReleases.jsx - Upcoming sneaker releases
│   │   ├── LatestNews.jsx   - News card grid
│   │   ├── RestocksFeed.jsx - Live restock feed
│   │   └── NewsletterSignup.jsx - Email subscription
│   ├── common/
│   │   ├── Button.jsx       - Reusable button component
│   │   ├── Card.jsx         - Reusable card component
│   │   ├── SizeChip.jsx     - Size badge component
│   │   └── NewsCard.jsx     - News article card
│   └── Home.jsx             - Main homepage composition
├── services/
│   └── firebase.js          - Firebase configuration
├── store/
│   └── swiftSoleStore.js    - Zustand state management
├── utils/
│   └── constants.js         - Design system and data
├── App.jsx                  - Root component
├── main.jsx                 - Entry point
└── index.css                - Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Copy `.env.example` to `.env` and add your Firebase configuration:

```bash
cp .env.example .env
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and navigate to the displayed URL (usually http://localhost:5173)

## Building for Production

```bash
npm run build
```

This will create a `dist` folder with the production build.

## Design System

### Color Palette

- Primary Background: `#111827`
- Secondary Background: `#1f2937`
- Tertiary Background: `#0f172a`
- Primary Text: `#ffffff`
- Secondary Text: `#e5e7eb`
- Accent (CTA): `#10b981`
- Border: `#374151`
- Muted: `#9ca3af`

### Typography

- Font: Inter (with system-ui fallback)
- H1: 4xl - 6xl
- H2: 3xl - 4xl
- H3: 2xl - 3xl
- Body: base (16px)
- Small: sm (14px)

## Components

### Layout Components

- **Header**: Fixed navigation with logo, nav links, and search
- **Footer**: Multi-column footer with company info and links

### Section Components

- **Hero**: Full-width hero with headline, subheadline, and CTAs
- **Features**: Two-column grid showcasing SwiftSole V3 and Pro
- **UpcomingReleases**: Grid of upcoming sneaker drops
- **LatestNews**: Three-column news card grid
- **RestocksFeed**: Vertical list of restock items with size chips
- **NewsletterSignup**: Email subscription with validation

### Common Components

- **Button**: Reusable CTA button with hover effects
- **Card**: Reusable card container with hover states
- **SizeChip**: Size badge for restock items
- **NewsCard**: News article card with thumbnail

## State Management

The app uses Zustand for global state management via `swiftSoleStore.js`:

- Releases data
- News data
- Restocks data
- Newsletter subscription state
- Loading and error states

## Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Add a web app to your Firebase project
4. Copy the configuration values to your `.env` file

## Firestore Collections

The app is designed to use the following Firestore collections:

- `releases` - Upcoming sneaker releases
- `restocks` - Live restock notifications
- `news` - Latest news articles
- `users` - User data
- `alerts` - User alert preferences

## License

© 2024 SwiftSole. All rights reserved.
