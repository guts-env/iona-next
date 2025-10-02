# ShopStick - E-commerce Product Catalog

A modern, high-performance e-commerce product catalog built with Next.js 15, TypeScript, and Feature-Sliced Design (FSD) architecture.

## 🚀 Features

### Product Catalog
- **Dynamic Product Listing** - Browse products with real-time updates
- **Advanced Search** - Search products by name with instant results
- **Smart Filtering** - Filter by category, price range, and sort options
- **Product Details** - Comprehensive product pages with image galleries
- **Responsive Design** - Mobile-first design with adaptive layouts

### UI/UX
- **Skeleton Loading States** - Smooth loading experience during data fetching
- **Category Navigation** - Sidebar navigation with category filtering
- **Mobile-Optimized** - Floating action button for category menu on mobile
- **Image Galleries** - Multi-image product views with thumbnail navigation
- **Rating System** - Star ratings and customer reviews

### Performance
- **Server Components** - Leverage React Server Components for optimal performance
- **Suspense Boundaries** - Granular loading states with React Suspense
- **Image Optimization** - Next.js Image component for optimized image delivery
- **Turbopack** - Fast development and build times with Turbopack

## 🛠 Tech Stack

### Core
- **Next.js 15.5.3** - React framework with App Router
- **React 19.1.0** - Latest React with Server Components
- **TypeScript 5** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework

### UI Components
- **Radix UI** - Accessible component primitives
  - Dialog, Select, Slider, Checkbox, Label, Scroll Area
- **Lucide React** - Beautiful icon library
- **shadcn/ui** - Re-usable component system

### State & Data
- **Axios** - HTTP client for API requests
- **DummyJSON API** - Mock e-commerce data

## 📁 Project Structure (FSD Architecture - well almost, the widgets are not lean here)

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page with product listing
│   ├── layout.tsx         # Root layout
│   └── products/
│       └── [id]/          # Dynamic product detail pages
├── entities/              # Business entities
│   ├── product/
│   │   ├── api/          # Product API calls
│   │   ├── model/        # Product types and models
│   │   └── index.ts
│   ├── category/
│   │   ├── api/          # Category API calls
│   │   ├── model/        # Category types
│   │   └── index.ts
│   └── cart/             # Cart entity (future)
├── features/              # User interactions
│   ├── filter-products/   # Product filtering feature
│   └── select-category/   # Category selection feature
├── widgets/               # Composite UI blocks
│   ├── ProductList.tsx    # Product grid with filters
│   ├── ProductCard.tsx    # Individual product card
│   ├── ProductDetail.tsx  # Product detail view
│   ├── Sidebar.tsx        # Category sidebar
│   ├── CategoryList.tsx   # Category navigation
│   └── Header.tsx         # App header
└── shared/                # Shared resources
    ├── api/              # API client and endpoints
    ├── lib/              # Utility functions
    └── ui/               # Shared UI components (Button, Card, Input, etc.)
```

### FSD Layer Responsibilities

1. **app/** - Page routing and layouts (Next.js App Router)
2. **entities/** - Business logic and data models
3. **features/** - User interactions and features
4. **widgets/** - Composite UI blocks combining entities and features
5. **shared/** - Reusable utilities, components, and configurations

## 🚦 Getting Started

### Prerequisites
- Node.js 20+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/iona-next.git
cd iona-next
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📜 Available Scripts

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Build for production with Turbopack
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎨 Key Components

### Product Filtering
- **Search** - Real-time product search with debouncing
- **Category Filter** - Filter by product categories
- **Price Range** - Min/max price filtering
- **Sort Options** - Sort by name, price, or rating

### Responsive Design
- **Mobile Menu** - Floating action button for category navigation
- **Adaptive Layouts** - 2-column mobile, 3-column tablet, 5-column desktop

### Loading States
- **Skeleton Screens** - Loading placeholders for better UX
- **Suspense Boundaries** - Granular loading with React Suspense

## 🔌 API Integration

Uses [DummyJSON](https://dummyjson.com/) for mock e-commerce data:
- `GET /products` - List all products
- `GET /products/search?q={query}` - Search products
- `GET /products/category/{category}` - Get products by category
- `GET /products/{id}` - Get product details
- `GET /products/categories` - List all categories

