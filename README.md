# AI Crowd Monitoring System - Landing Page

A premium, futuristic landing page for an AI-powered crowd monitoring and safety intelligence platform.

## Features

### Design Elements
- **Dark Theme**: Deep navy background (#0a0e27) with sophisticated styling
- **Glassmorphism Cards**: Semi-transparent glass-effect components with backdrop blur
- **Neon Glow Effects**: Dynamic shadow and glow effects on interactive elements
- **Animated Backgrounds**: Floating particles and gradient orbs with smooth animations
- **Modern Typography**: Using Inter font for clean, professional text
- **Responsive Layout**: Fully responsive design that works on all screen sizes

### Key Sections

1. **Navbar**
   - Fixed navigation with branding
   - Quick links to Features, Analytics, Pricing, Contact
   - Call-to-action button

2. **Hero Section**
   - Large gradient text heading: "AI Crowd Monitoring"
   - Subtitle: "Real-Time Crowd Analysis and Safety Intelligence"
   - Two CTA buttons: "Start Monitoring" and "View Analytics"
   - Interactive tech visualization with animated circles and nodes

3. **Statistics Section**
   - Live counter animations
   - Four key metrics: Accuracy (98%), Cameras Active (12), Alerts Generated (48), People Tracked (1200+)
   - Glass-morphism cards with hover effects

4. **Features Section**
   - 4 feature cards with icons
   - Gradient accent lines that expand on hover
   - Features: Real-Time Analysis, Safety Alerts, Advanced Analytics, Multi-Camera Support
   - Call-to-action button: "Schedule Demo"

## Technical Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4 with custom utilities
- **Animations**: CSS keyframes for float, glow-pulse, and slide-in effects
- **Components**: Modular React components

## Custom CSS Utilities

- `.gradient-text`: Blue-purple gradient text effect
- `.glass`: Glassmorphism card effect
- `.glass-hover`: Glass card with hover transition
- `.glow`, `.glow-lg`: Shadow glow effects
- `.animate-float`: Floating animation
- `.animate-glow-pulse`: Pulsing glow animation
- `.animate-slide-in`: Slide-in entrance animation

## Color Palette

- **Background**: #0a0e27 (Deep Navy)
- **Primary**: #6366f1 (Indigo)
- **Accent**: #a78bfa (Purple)
- **Text**: #ffffff (White)
- **Muted**: #94a3b8 (Slate)

## Running Locally

```bash
pnpm install
pnpm dev
```

Visit `http://localhost:3000` to see the landing page.

## Components

- `components/navbar.tsx` - Navigation header
- `components/hero.tsx` - Hero section with CTA
- `components/statistics.tsx` - Animated statistics cards
- `components/features.tsx` - Feature showcase section
- `components/animated-background.tsx` - Animated background with particles and gradients

## Animations

- **Background**: Floating gradient orbs with 3D effect
- **Particles**: 15 floating particles with randomized animations
- **Cards**: Hover effects with gradient transitions
- **Counters**: Animated number counters that count up on page load
- **Buttons**: Glow effects and shadow transitions
