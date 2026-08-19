# 🎨 Visual Guide & Architecture

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    PHARMA STORE APP                      │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │         NavbarHeader (Search + Logo)             │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │              MAIN CONTENT AREA                   │   │
│  │  ┌────────────────────────────────────────────┐  │   │
│  │  │  Route: /                                  │  │   │
│  │  │  Component: CategoriesPage                 │  │   │
│  │  │  Shows: All 11 Categories                  │  │   │
│  │  └────────────────────────────────────────────┘  │   │
│  │                                                   │   │
│  │  ┌────────────────────────────────────────────┐  │   │
│  │  │  Route: /products/:categorySlug            │  │   │
│  │  │  Component: ProductListingPage             │  │   │
│  │  │  Shows: Products by Category               │  │   │
│  │  └────────────────────────────────────────────┘  │   │
│  │                                                   │   │
│  │  ┌────────────────────────────────────────────┐  │   │
│  │  │  Route: /product/:productId                │  │   │
│  │  │  Component: ProductDetailsPage             │  │   │
│  │  │  Shows: Single Product Details             │  │   │
│  │  └────────────────────────────────────────────┘  │   │
│  │                                                   │   │
│  │  ┌────────────────────────────────────────────┐  │   │
│  │  │  Route: /search?q=query                    │  │   │
│  │  │  Component: SearchResultsPage              │  │   │
│  │  │  Shows: Search Results                     │  │   │
│  │  └────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Footer (Links & Info)               │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## 📱 Page Flow Diagram

```
                    ┌─────────────────┐
                    │  HOME PAGE      │
                    │ (Categories)    │
                    └────────┬────────┘
                             │
                    Click Category
                             │
                    ┌────────▼────────┐
                    │ PRODUCT LISTING │
                    │   (By Category) │
                    └────────┬────────┘
                             │
                    Click Product
                             │
                    ┌────────▼────────┐
                    │ PRODUCT DETAILS │
                    │  (Single Item)  │
                    └─────────────────┘

                    ┌─────────────────┐
                    │  SEARCH BAR     │
                    │  (In Navbar)    │
                    └────────┬────────┘
                             │
                    Enter Search Query
                             │
                    ┌────────▼────────┐
                    │ SEARCH RESULTS  │
                    │  (Filtered)     │
                    └─────────────────┘
```

## 🧩 Component Hierarchy

```
App
├── NavbarHeader
│   └── Search Input
├── Routes
│   ├── CategoriesPage
│   │   └── CategoryCard (x11)
│   │       └── Link to ProductListingPage
│   │
│   ├── ProductListingPage
│   │   └── ProductCard (x multiple)
│   │       └── Link to ProductDetailsPage
│   │
│   ├── ProductDetailsPage
│   │   ├── Product Image
│   │   ├── Product Info
│   │   ├── Price & Discount
│   │   ├── Rating & Reviews
│   │   ├── Stock Status
│   │   └── Action Buttons
│   │
│   └── SearchResultsPage
│       └── ProductCard (x filtered)
│           └── Link to ProductDetailsPage
│
└── Footer
    ├── Company Info
    ├── Quick Links
    ├── Policies
    └── Contact Info
```

## 📊 Data Flow Diagram

```
┌──────────────────┐
│   mockData.js    │
├──────────────────┤
│  categories[]    │
│  products[]      │
└────────┬─────────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │          │          │          │
    ▼          ▼          ▼          ▼
CategoriesPage ProductListing ProductDetails SearchResults
    │          Page         Page         Page
    │          │            │           │
    ▼          ▼            ▼           ▼
CategoryCard ProductCard ProductCard ProductCard
```

## 🎯 Routing Map

```
URL Structure:
├── /
│   └── CategoriesPage (Home)
│
├── /products/:categorySlug
│   ├── /products/cold-cough
│   ├── /products/diabetes-care
│   ├── /products/pain-relief
│   ├── /products/skin-care
│   ├── /products/digestive-health
│   ├── /products/womens-health
│   ├── /products/mens-health
│   ├── /products/baby-care
│   ├── /products/ayurvedic
│   ├── /products/homeopathic
│   └── /products/personal-care
│
├── /product/:productId
│   ├── /product/1
│   ├── /product/2
│   ├── /product/3
│   └── ... (up to /product/22)
│
└── /search?q=query
    ├── /search?q=cough
    ├── /search?q=pain
    └── /search?q=any-keyword
```

## 🎨 UI Layout Breakdown

### Home Page (Categories)
```
┌─────────────────────────────────────────┐
│  💊 Pharma Store    [Search Box]        │
├─────────────────────────────────────────┤
│                                         │
│  Shop by Category                       │
│                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────┐ │
│  │ 🤧 Cold  │  │ 🩺 Diab  │  │ 💊 P │ │
│  │ & Cough  │  │ Care     │  │ Relief│ │
│  └──────────┘  └──────────┘  └──────┘ │
│                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────┐ │
│  │ 🧴 Skin  │  │ 🫘 Digest│  │ 👩 W │ │
│  │ Care     │  │ Health   │  │ Health│ │
│  └──────────┘  └──────────┘  └──────┘ │
│                                         │
│  ... (more categories)                  │
│                                         │
├─────────────────────────────────────────┤
│  Footer: About | Contact | Policies    │
└─────────────────────────────────────────┘
```

### Product Listing Page
```
┌─────────────────────────────────────────┐
│  💊 Pharma Store    [Search Box]        │
├─────────────────────────────────────────┤
│                                         │
│  ← 🤧 Cold & Cough                      │
│  Showing 2 products                     │
│                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────┐ │
│  │ [Image]  │  │ [Image]  │  │ [Img]│ │
│  │ Cough    │  │ Cold     │  │ ...  │ │
│  │ Syrup    │  │ Relief   │  │      │ │
│  │ ₹120     │  │ ₹85      │  │      │ │
│  │ ★4.5     │  │ ★4.2     │  │      │ │
│  └──────────┘  └──────────┘  └──────┘ │
│                                         │
├─────────────────────────────────────────┤
│  Footer: About | Contact | Policies    │
└─────────────────────────────────────────┘
```

### Product Details Page
```
┌─────────────────────────────────────────┐
│  💊 Pharma Store    [Search Box]        │
├─────────────────────────────────────────┤
│                                         │
│  ← Back to Categories                   │
│                                         │
│  ┌──────────────┐  ┌──────────────────┐│
│  │              │  │ Cough Syrup      ││
│  │   [Image]    │  │ ★ 4.5 (234)      ││
│  │   -20%       │  │                  ││
│  │              │  │ ₹120             ││
│  │              │  │ ₹150 (Save ₹30)  ││
│  │              │  │                  ││
│  │              │  │ ✓ In Stock (50)  ││
│  │              │  │                  ││
│  │              │  │ Description:     ││
│  │              │  │ Effective cough  ││
│  │              │  │ syrup...         ││
│  │              │  │                  ││
│  │              │  │ [Add to Cart]    ││
│  │              │  │ [Buy Now]        ││
│  └──────────────┘  └──────────────────┘│
│                                         │
├─────────────────────────────────────────┤
│  Footer: About | Contact | Policies    │
└─────────────────────────────────────────┘
```

### Search Results Page
```
┌─────────────────────────────────────────┐
│  💊 Pharma Store    [Search Box]        │
├─────────────────────────────────────────┤
│                                         │
│  Search Results for "cough"             │
│  Found 3 product(s)                     │
│                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────┐ │
│  │ [Image]  │  │ [Image]  │  │ [Img]│ │
│  │ Cough    │  │ Homeo    │  │ ...  │ │
│  │ Syrup    │  │ Cough    │  │      │ │
│  │ ₹120     │  │ ₹180     │  │      │ │
│  │ ★4.5     │  │ ★4.2     │  │      │ │
│  └──────────┘  └──────────┘  └──────┘ │
│                                         │
├─────────────────────────────────────────┤
│  Footer: About | Contact | Policies    │
└─────────────────────────────────────────┘
```

## 📐 Responsive Breakpoints

```
Desktop (lg ≥ 992px)
┌─────────────────────────────────────────┐
│ [Cat1] [Cat2] [Cat3] [Cat4]             │
│ [Cat5] [Cat6] [Cat7] [Cat8]             │
│ [Cat9] [Cat10] [Cat11]                  │
└─────────────────────────────────────────┘

Tablet (md ≥ 768px)
┌──────────────────────────┐
│ [Cat1] [Cat2] [Cat3]     │
│ [Cat4] [Cat5] [Cat6]     │
│ [Cat7] [Cat8] [Cat9]     │
│ [Cat10] [Cat11]          │
└──────────────────────────┘

Mobile (xs < 576px)
┌──────────────┐
│ [Category1]  │
│ [Category2]  │
│ [Category3]  │
│ [Category4]  │
│ ...          │
└──────────────┘
```

## 🔄 State Management Flow

```
App Component
│
├── searchQuery (state)
│   └── Updated by NavbarHeader.onSearch()
│       └── Passed to SearchResultsPage
│
└── Routes
    ├── CategoriesPage
    │   └── No state needed
    │
    ├── ProductListingPage
    │   └── Gets categorySlug from URL params
    │       └── Filters products from mockData
    │
    ├── ProductDetailsPage
    │   └── Gets productId from URL params
    │       └── Finds product from mockData
    │
    └── SearchResultsPage
        └── Gets query from URL params
            └── Filters products from mockData
```

## 🎯 Component Communication

```
NavbarHeader
    │
    └─ onSearch callback
       │
       └─ Sends query to App
          │
          └─ App navigates to /search?q=query
             │
             └─ SearchResultsPage receives query
                │
                └─ Displays filtered results
```

## 📦 Data Structure Visualization

### Category Object
```
{
  id: 1                    ← Unique identifier
  name: "Cold & Cough"     ← Display name
  slug: "cold-cough"       ← URL-friendly name
  icon: "🤧"               ← Emoji icon
}
```

### Product Object
```
{
  id: 1                    ← Unique identifier
  name: "Cough Syrup"      ← Product name
  category: "cold-cough"   ← Category slug
  price: 120               ← Current price
  originalPrice: 150       ← Original price
  rating: 4.5              ← Star rating
  reviews: 234             ← Review count
  image: "url"             ← Image URL
  description: "..."       ← Product description
  stock: 50                ← Available quantity
}
```

## 🎨 Color Scheme

```
Primary Colors:
├── Primary Blue: #0d6efd (Bootstrap primary)
├── Success Green: #198754 (In stock)
├── Danger Red: #dc3545 (Out of stock, discount)
├── Warning Yellow: #ffc107 (Ratings)
└── Light Gray: #f8f9fa (Background)

Text Colors:
├── Dark: #333 (Main text)
├── Muted: #6c757d (Secondary text)
└── White: #fff (On dark backgrounds)
```

## 📊 File Size Reference

```
Components:
├── CategoryCard.jsx: ~30 lines
├── ProductCard.jsx: ~50 lines
├── NavbarHeader.jsx: ~35 lines
└── Footer.jsx: ~45 lines

Pages:
├── CategoriesPage.jsx: ~25 lines
├── ProductListingPage.jsx: ~55 lines
├── ProductDetailsPage.jsx: ~95 lines
└── SearchResultsPage.jsx: ~50 lines

Data:
└── mockData.js: ~250 lines

Total: ~600 lines of code
```

---

This visual guide helps understand the structure and flow of the application!
