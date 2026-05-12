# LUCIUS STUDIOS

Premium luxury fashion ecommerce website with dark luxury aesthetics, cinematic animations, and modern Middle Eastern luxury vibe.

## Features

- **Cinematic Landing Page**: GSAP-powered animations with parallax effects
- **Luxury Product Collection**: Smooth filtering and product grid with hover animations
- **Product Detail Page**: Interactive gallery with cinematic transitions
- **Shopping Cart**: Animated cart with real-time updates
- **Checkout System**: Luxury checkout design with DOKU payment integration
- **Authentication**: Supabase Auth with Google OAuth support
- **User Dashboard**: Profile management, order history, wishlist
- **Admin Dashboard**: Product management, order tracking, analytics
- **Smooth Scrolling**: Lenis smooth scroll for premium feel
- **Responsive Design**: Optimized for mobile, tablet, and desktop

## Tech Stack

### Frontend
- Vite
- React 18
- TypeScript
- Tailwind CSS
- GSAP (with ScrollTrigger)
- Framer Motion
- React Router DOM
- Zustand (state management)
- Lenis (smooth scroll)
- Lucide React (icons)
- Sonner (toasts)

### Backend
- Supabase Cloud (PostgreSQL)
- Supabase Auth
- Supabase Storage
- Supabase Edge Functions

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account (free tier works)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=https://ltklzqsobobyqvvaqsqf.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

Get your Supabase anon key from your Supabase project dashboard under Project Settings > API.

### 3. Setup Supabase Database

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Open the `supabase/schema.sql` file
4. Run the SQL script to create tables and policies

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## Color Palette

- **Background**: `#050505` (Deep black)
- **Secondary**: `#111111` (Dark gray)
- **Text**: `#F5F5F5` (Off-white)
- **Accent**: `#C2A878` (Gold)
- **Muted**: `#7A7A7A` (Gray)

## Typography

- **Primary**: Space Grotesk
- **Secondary**: Cairo (Semi-Arabic)
- **Tertiary**: IBM Plex Sans Arabic

## Project Structure

```
src/
├── components/      # React components
├── context/         # React contexts
├── pages/           # Page components
├── routes/          # React Router configuration
├── store/           # Zustand stores
├── types/           # TypeScript types
├── utils/           # Utility functions
└── lib/             # External libraries configuration
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

---

**Lucius Studios** - Luxury Redefined
