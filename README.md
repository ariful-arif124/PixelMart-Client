
# PixelMart - Digital Product Marketplace

PixelMart is a full-stack digital product marketplace that connects independent creators with buyers. Users can discover, compare, purchase and securely download digital resources, while sellers can publish products and manage their earnings through a dedicated dashboard.

## Live Links

- Live Website: https://pixel-mart-client-amber.vercel.app
- Live Backend: https://pixelmart-server-lcpo.onrender.com
- Client Repository: https://github.com/ariful-arif124/PixelMart-Client
- Server Repository: https://github.com/ariful-arif124/PixelMart-Server

## Key Features

### Public Marketplace

- Responsive and modern user interface
- Light and dark theme support
- Digital product browsing and discovery
- Product search, filtering, sorting and pagination
- Product details and creator profiles
- Product comparison and wishlist
- AI-powered product recommendations using Google Gemini
- Customer ratings and verified-purchaser reviews

### Authentication and Authorization

- Email and password registration
- Google OAuth authentication
- Better Auth session management
- JWT-based API authentication
- Role-based access control
- Protected buyer, seller and admin dashboards

### Buyer Dashboard

- Shopping cart management
- Stripe checkout integration
- Purchase history
- Secure digital product downloads
- Wishlist management
- Product reviews and ratings
- Profile management

### Seller Dashboard

- Seller application and approval workflow
- Digital product creation and management
- Product thumbnail and digital file uploads
- Product approval status tracking
- Sales and earnings overview
- Seller profile management

### Admin Dashboard

- Platform overview and statistics
- User and seller management
- Seller application approval
- Product approval and moderation
- Order and transaction management
- Platform commission reporting

### User Experience

- Responsive layouts for desktop, tablet and mobile
- Smooth animations and transitions
- Toast notifications
- Custom animated loading page
- Custom 404 Not Found page
- Custom error page with retry functionality

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend framework |
| React 19 | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS 4 | Styling |
| Shadcn-style UI | Reusable components |
| Motion | Animations |
| Recharts | Dashboard data visualization |
| Lucide React | Icons |
| Sonner | Toast notifications |
| Better Auth | Authentication |
| Stripe | Payment integration |
| Google Gemini | AI recommendations |

## System Architecture

The frontend communicates with the Express backend through Next.js API rewrites. The backend manages authentication, database operations, product permissions, payments and secure downloads.

```text
Next.js Frontend
       |
Next.js API Proxy
       |
Express Backend
       |
MongoDB Atlas
```

## Local Installation

### Prerequisites

- Node.js 22 or later
- npm
- Git
- Running PixelMart backend

### Clone the Repository

```bash
git clone https://github.com/ariful-arif124/PixelMart-Client.git
cd PixelMart-Client
```

### Install Dependencies

```bash
npm ci
```

### Environment Variables

Create a `.env.local` file in the project root.

```env
API_SERVER_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_LOGIN=true
```

Set `NEXT_PUBLIC_GOOGLE_LOGIN` to `false` if Google OAuth is not configured on the backend.

### Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Commands

| Command | Description |
|---|---|
| npm run dev | Start development server |
| npm run build | Create production build |
| npm run start | Run production build |
| npm run typecheck | Check TypeScript types |

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── error.tsx
│   └── status-pages.module.css
├── components/
│   ├── shadcn/
│   ├── marketplace.tsx
│   └── ui.tsx
└── lib/
    └── api.ts
public/
```

## Deployment

The frontend is deployed on Vercel.

Production environment variables:

```env
API_SERVER_URL=https://pixelmart-server-lcpo.onrender.com
NEXT_PUBLIC_GOOGLE_LOGIN=true
```

The production backend is hosted on Render, with MongoDB Atlas providing database storage.

## Security

- Protected dashboard routes
- Role-based authorization
- Secure authentication sessions
- Server-side payment verification
- Authorized digital product downloads
- Sensitive credentials stored in environment variables

## Developer

**Ariful Islam**

GitHub: https://github.com/ariful-arif124

## Project Purpose

PixelMart was developed as a full-stack marketplace project to demonstrate modern web development, authentication, database management, payment processing, artificial intelligence integration and production deployment.
