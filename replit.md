# fab[IA]na Creative Portfolio

## Overview

fab[IA]na is a modern creative portfolio website for a creative strategist who specializes in blending artistry and artificial intelligence. The platform showcases a comprehensive digital ecosystem that combines photography, design, video production, automation, and AI integration to help creators and entrepreneurs establish strong digital presences.

The website features a dark, modern aesthetic with gradient highlights and serves as both a portfolio showcase and client acquisition platform. It demonstrates complete creative solutions including branding, web development, content creation, and custom AI assistants.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 19** with TypeScript for modern component-based UI development
- **Vite** as the build tool providing fast development experience and optimized production builds
- **Tailwind CSS** for utility-first styling with a custom dark theme design system
- **shadcn/ui** component library providing consistent, accessible UI components
- **React Router (Wouter)** for lightweight client-side routing
- **TanStack Query** for server state management and API data fetching

### Backend Architecture
- **Express.js** server handling API routes and serving static assets
- **TypeScript** throughout the backend for type safety
- **RESTful API** design pattern for clean separation of concerns
- **Modular storage layer** with interface-based design supporting easy swapping of data sources

### Data Storage Solutions
- **PostgreSQL** database via Neon serverless hosting
- **Drizzle ORM** for type-safe database operations and schema management
- **Schema-driven development** with shared types between frontend and backend
- **Database tables**: users (admin), projects (portfolio items), contact_submissions (leads)

### Authentication and Authorization
- **Session-based authentication** ready for admin functionality
- **Connect-pg-simple** for PostgreSQL session storage
- **Prepared for expansion** with user management infrastructure in place

### External Dependencies
- **Neon Database** - Serverless PostgreSQL hosting for production data storage
- **SendGrid** - Email service integration for contact form notifications and outreach
- **Google Fonts** - Typography hosting (Inter and Space Grotesk fonts)
- **Lucide React** - Icon system providing consistent visual elements
- **Image assets** - Portfolio images and visual content stored in attached_assets

The architecture follows a separation of concerns with shared TypeScript schemas ensuring type safety across the full stack. The design system is carefully crafted with CSS custom properties for consistent theming, and the component structure supports both development examples and production deployment.