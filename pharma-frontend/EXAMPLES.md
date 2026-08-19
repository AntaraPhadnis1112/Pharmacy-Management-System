# Code Examples & Usage Guide

## 🎯 Component Usage Examples

### 1. Using CategoryCard Component

```jsx
import { CategoryCard } from "./components/CategoryCard";
import { categories } from "./data/mockData";

function MyComponent() {
  return (
    <div>
      {categories.map((category) => (
        <CategoryCard 
          key={category.id} 
          category={category}
          onClick={() => console.log("Category clicked")}
        />
      ))}
    </div>
  );
}
```

### 2. Using ProductCard Component

```jsx
import { ProductCard } from "./components/ProductCard";
import { products } from "./data/mockData";

function MyComponent() {
  return (
    <div className="row">
      {products.map((product) => (
        <div key={product.id} className="col-md-3">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
```

### 3. Using NavbarHeader Component

```jsx
import { NavbarHeader } from "./components/NavbarHeader";

function App() {
  function handleSearch(query) {
    console.log("Search query:", query);
    // Do something with the search query
  }

  return (
    <>
      <NavbarHeader onSearch={handleSearch} />
      {/* Rest of app */}
    </>
  );
}
```

### 4. Using Footer Component

```jsx
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      {/* Main content */}
      <Footer />
    </>
  );
}
```

## 📄 Page Usage Examples

### 1. CategoriesPage - Display All Categories

```jsx
import { CategoriesPage } from "./pages/CategoriesPage";

// In your router:
<Route path="/" element={<CategoriesPage />} />

// This page automatically:
// - Imports categories from mockData
// - Displays them in a responsive grid
// - Links to product listing page
```

### 2. ProductListingPage - Show Products by Category

```jsx
import { ProductListingPage } from "./pages/ProductListingPage";

// In your router:
<Route path="/products/:categorySlug" element={<ProductListingPage />} />

// Usage:
// - Navigate to /products/cold-cough
// - Shows all products in "cold-cough" category
// - Filters automatically based on URL parameter
```

### 3. ProductDetailsPage - Show Single Product

```jsx
import { ProductDetailsPage } from "./pages/ProductDetailsPage";

// In your router:
<Route path="/product/:productId" element={<ProductDetailsPage />} />

// Usage:
// - Navigate to /product/1
// - Shows detailed info for product with id=1
// - Displays price, rating, stock, description
```

### 4. SearchResultsPage - Show Search Results

```jsx
import { SearchResultsPage } from "./pages/SearchResultsPage";

// In your router:
<Route path="/search" element={<SearchResultsPage />} />

// Usage:
// - Navigate to /search?q=cough
// - Shows all products matching "cough"
// - Searches in product name and description
```

## 🔄 Data Flow Examples

### Example 1: Filtering Products by Category

```javascript
import { products } from "./data/mockData";

// Get all products in "cold-cough" category
const coldCoughProducts = products.filter(
  (product) => product.category === "cold-cough"
);

console.log(coldCoughProducts);
// Output: [
//   { id: 1, name: "Cough Syrup", category: "cold-cough", ... },
//   { id: 2, name: "Cold Relief Tablets", category: "cold-cough", ... }
// ]
```

### Example 2: Searching Products

```javascript
import { products } from "./data/mockData";

function searchProducts(query) {
  const lowerQuery = query.toLowerCase();
  
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery)
  );
}

// Usage:
const results = searchProducts("cough");
console.log(results); // Shows all products with "cough" in name or description
```

### Example 3: Finding a Single Product

```javascript
import { products } from "./data/mockData";

function getProductById(id) {
  return products.find((product) => product.id === id);
}

// Usage:
const product = getProductById(1);
console.log(product);
// Output: { id: 1, name: "Cough Syrup", price: 120, ... }
```

### Example 4: Calculating Discount

```javascript
function calculateDiscount(originalPrice, currentPrice) {
  return Math.round(
    ((originalPrice - currentPrice) / originalPrice) * 100
  );
}

// Usage:
const discount = calculateDiscount(150, 120);
console.log(discount); // Output: 20 (20% discount)
```

## 🎨 Styling Examples

### Example 1: Custom Card Styling

```jsx
import { Card } from "react-bootstrap";

function MyCard() {
  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Body>
        <Card.Title>My Title</Card.Title>
        <Card.Text>My content</Card.Text>
      </Card.Body>
    </Card>
  );
}

// Bootstrap classes used:
// - h-100: Full height
// - shadow-sm: Small shadow
// - border-0: No border
```

### Example 2: Responsive Grid

```jsx
import { Container, Row, Col } from "react-bootstrap";

function MyGrid() {
  return (
    <Container>
      <Row className="g-4">
        <Col lg={3} md={6} sm={6} xs={12}>
          {/* 4 columns on desktop, 2 on tablet, 1 on mobile */}
        </Col>
      </Row>
    </Container>
  );
}

// Breakpoints:
// - lg: 3 columns (desktop)
// - md: 6 columns (tablet)
// - sm: 6 columns (small tablet)
// - xs: 12 columns (mobile)
```

### Example 3: Flexbox Utilities

```jsx
function MyComponent() {
  return (
    <div className="d-flex align-items-center justify-content-between">
      <span>Left content</span>
      <span>Right content</span>
    </div>
  );
}

// Bootstrap classes:
// - d-flex: Display flex
// - align-items-center: Vertical center
// - justify-content-between: Space between
```

## 🔗 Routing Examples

### Example 1: Navigate to Category Products

```jsx
import { Link } from "react-router-dom";

function CategoryCard({ category }) {
  return (
    <Link to={`/products/${category.slug}`}>
      {category.name}
    </Link>
  );
}

// Clicking link navigates to:
// /products/cold-cough
// /products/diabetes-care
// etc.
```

### Example 2: Navigate to Product Details

```jsx
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      {product.name}
    </Link>
  );
}

// Clicking link navigates to:
// /product/1
// /product/2
// etc.
```

### Example 3: Navigate with Search Query

```jsx
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  function handleSearch(query) {
    navigate(`/search?q=${query}`);
  }

  return (
    <input 
      onChange={(e) => handleSearch(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

## 📊 State Management Examples

### Example 1: Search State in App

```jsx
import { useState } from "react";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  function handleSearch(query) {
    setSearchQuery(query);
    // Pass to SearchResultsPage
  }

  return (
    <>
      <NavbarHeader onSearch={handleSearch} />
      {/* Use searchQuery in other components */}
    </>
  );
}
```

### Example 2: Category Selection State

```jsx
import { useState } from "react";

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  function handleCategorySelect(category) {
    setSelectedCategory(category);
    // Filter products based on selected category
  }

  return (
    <>
      <CategoryCards onSelectCategory={handleCategorySelect} />
      {/* Show products for selectedCategory */}
    </>
  );
}
```

## 🎯 Common Patterns

### Pattern 1: Conditional Rendering

```jsx
function ProductCard({ product }) {
  return (
    <>
      {product.stock > 0 ? (
        <button>Add to Cart</button>
      ) : (
        <button disabled>Out of Stock</button>
      )}
    </>
  );
}
```

### Pattern 2: Array Mapping

```jsx
function CategoryList({ categories }) {
  return (
    <div>
      {categories.map((category) => (
        <div key={category.id}>
          {category.name}
        </div>
      ))}
    </div>
  );
}
```

### Pattern 3: Filtering and Mapping

```jsx
function ProductsByCategory({ products, categorySlug }) {
  return (
    <div>
      {products
        .filter((p) => p.category === categorySlug)
        .map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
    </div>
  );
}
```

### Pattern 4: Using useMemo for Performance

```jsx
import { useMemo } from "react";

function ProductList({ products, categorySlug }) {
  const filteredProducts = useMemo(
    () => products.filter((p) => p.category === categorySlug),
    [products, categorySlug]
  );

  return (
    <div>
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

## 🚀 Advanced Examples

### Example 1: Add Product to Cart (Future Enhancement)

```jsx
function ProductDetailsPage() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart([...cart, product]);
    alert("Added to cart!");
  }

  return (
    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  );
}
```

### Example 2: Filter Products by Price (Future Enhancement)

```jsx
function ProductFilter({ products }) {
  const [maxPrice, setMaxPrice] = useState(1000);

  const filtered = products.filter((p) => p.price <= maxPrice);

  return (
    <>
      <input 
        type="range" 
        max="5000" 
        onChange={(e) => setMaxPrice(e.target.value)}
      />
      {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
    </>
  );
}
```

### Example 3: Sort Products (Future Enhancement)

```jsx
function ProductSort({ products }) {
  const [sortBy, setSortBy] = useState("name");

  const sorted = [...products].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return a.name.localeCompare(b.name);
  });

  return (
    <>
      <select onChange={(e) => setSortBy(e.target.value)}>
        <option value="name">Sort by Name</option>
        <option value="price">Sort by Price</option>
        <option value="rating">Sort by Rating</option>
      </select>
      {sorted.map((p) => <ProductCard key={p.id} product={p} />)}
    </>
  );
}
```

## 📝 Tips & Best Practices

1. **Always use `key` prop** when mapping arrays
2. **Use `useMemo`** for expensive calculations
3. **Keep components small** and focused
4. **Pass data via props**, not global state (for now)
5. **Use semantic HTML** for accessibility
6. **Test on mobile** devices
7. **Use Bootstrap classes** for consistency
8. **Add comments** to explain complex logic

---

These examples should help you understand how to use and extend the components!
