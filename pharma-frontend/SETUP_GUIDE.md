# Pharmaceutical E-Commerce Frontend - Setup Guide

## Project Overview
This is a clean, beginner-friendly React frontend for a pharmaceutical e-commerce platform. It includes category browsing, product listing, product details, and search functionality.

## Project Structure
```
src/
├── components/
│   ├── CategoryCard.jsx      # Reusable category card component
│   ├── ProductCard.jsx       # Reusable product card component
│   ├── NavbarHeader.jsx      # Navigation bar with search
│   └── Footer.jsx            # Footer component
├── pages/
│   ├── CategoriesPage.jsx    # Home page - all categories
│   ├── ProductListingPage.jsx # Products by category
│   ├── ProductDetailsPage.jsx # Single product details
│   └── SearchResultsPage.jsx # Search results
├── data/
│   └── mockData.js           # Mock categories and products
├── App.jsx                   # Main app with routing
├── main.jsx                  # Entry point with Bootstrap import
└── index.css                 # Global styles
```

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

This will install:
- React 19.2.0
- React DOM 19.2.0
- React Bootstrap 2.10.0
- Bootstrap 5.3.0
- React Router DOM 6.20.0

### 2. Start Development Server
```bash
npm run dev
```

The app will run on `http://localhost:5173` (or another port if 5173 is in use)

### 3. Build for Production
```bash
npm run build
```

## Features Implemented

### ✅ Core Pages
- **Home Page (Categories)**: Displays all 11 pharmaceutical categories
- **Product Listing**: Shows products filtered by selected category
- **Product Details**: Displays detailed information about a single product
- **Search Results**: Shows products matching search query

### ✅ Reusable Components
- **CategoryCard**: Displays category with icon and name
- **ProductCard**: Shows product with image, price, rating, and discount
- **NavbarHeader**: Navigation bar with search functionality
- **Footer**: Company information and links

### ✅ Features
- Responsive design (mobile, tablet, desktop)
- Product search functionality
- Category filtering
- Price display with discount calculation
- Product ratings and reviews
- Stock status indicator
- Clean, commented code for beginners

## How to Use

### Navigate to a Category
1. Click on any category card on the home page
2. View all products in that category

### View Product Details
1. Click on any product card
2. See full product information, price, rating, and stock status

### Search for Products
1. Use the search bar in the navbar
2. Type product name or keyword
3. View matching products

## Mock Data Structure

### Categories
Each category has:
- `id`: Unique identifier
- `name`: Category name
- `slug`: URL-friendly name
- `icon`: Emoji icon

### Products
Each product has:
- `id`: Unique identifier
- `name`: Product name
- `category`: Category slug
- `price`: Current price
- `originalPrice`: Original price (for discount calculation)
- `rating`: Star rating (0-5)
- `reviews`: Number of reviews
- `image`: Product image URL
- `description`: Product description
- `stock`: Available quantity

## Customization Guide

### Add New Categories
Edit `src/data/mockData.js`:
```javascript
export const categories = [
  { id: 12, name: "New Category", slug: "new-category", icon: "🆕" },
  // ... more categories
];
```

### Add New Products
Edit `src/data/mockData.js`:
```javascript
export const products = [
  {
    id: 23,
    name: "New Product",
    category: "category-slug",
    price: 100,
    originalPrice: 150,
    rating: 4.5,
    reviews: 50,
    image: "https://image-url.com/image.jpg",
    description: "Product description",
    stock: 100,
  },
  // ... more products
];
```

### Modify Styling
- Global styles: Edit `src/index.css`
- Bootstrap classes: Used throughout components
- Custom hover effects: Already included in CSS

### Change Colors
Update Bootstrap theme colors in `src/index.css` or use Bootstrap utility classes in components.

## Routing Structure

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | CategoriesPage | Home - all categories |
| `/products/:categorySlug` | ProductListingPage | Products by category |
| `/product/:productId` | ProductDetailsPage | Single product details |
| `/search?q=query` | SearchResultsPage | Search results |

## Component Props

### CategoryCard
```javascript
<CategoryCard 
  category={{ id, name, slug, icon }}
  onClick={() => {}}
/>
```

### ProductCard
```javascript
<ProductCard 
  product={{ id, name, price, originalPrice, rating, reviews, image, description, stock }}
/>
```

### NavbarHeader
```javascript
<NavbarHeader 
  onSearch={(query) => {}}
/>
```

## Next Steps for Enhancement

1. **Add Cart Functionality**: Create a cart context/state
2. **Add Authentication**: Implement user login/signup
3. **Connect to Backend**: Replace mock data with API calls
4. **Add Filters**: Filter by price, rating, stock
5. **Add Sorting**: Sort by price, rating, popularity
6. **Add Wishlist**: Save favorite products
7. **Add Reviews**: User reviews and ratings
8. **Add Payment**: Integrate payment gateway

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Bootstrap Not Loading
Ensure `import 'bootstrap/dist/css/bootstrap.min.css'` is in `src/main.jsx`

### Routing Not Working
Ensure `react-router-dom` is installed: `npm install react-router-dom`

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License
This project is open source and available for educational purposes.
