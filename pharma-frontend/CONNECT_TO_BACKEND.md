# 🔗 How to Connect to Your Spring Boot Backend

## Where to Connect

### File: `src/Api/productApi.js`

This file handles all communication with your backend.

```javascript
const BASE_URL = "http://localhost:8080/api/products";
```

**This is where your backend URL is configured.**

---

## Step 1: Add CORS to Spring Boot

Create file: `src/main/java/com/pharmaproject/config/CorsConfig.java`

```java
package com.pharmaproject.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```
---

## Step 2: Start Your Spring Boot Backend

```bash
mvn spring-boot:run
```

**Backend runs on:** `http://localhost:8080`

---

## Step 3: Start React Frontend

```bash
npm run dev
```

**Frontend runs on:** `http://localhost:5173`

---

## Step 4: Test Connection

1. Open http://localhost:5173
2. Click **⚙️ Admin**
3. Click **➕ Add New Product**
4. Fill form and click "Add Product"
5. Product should appear in table ✅

---

## API Functions Available

### In `src/Api/productApi.js`:

```javascript
// Get all products
fetchProducts()

// Get product by ID
getProductById(id)

// Search products
searchProducts(keyword)

// Get products by category
getProductsByCategory(category)

// Create product
createProduct(productData)

// Update product
updateProduct(id, productData)

// Delete product
deleteProduct(id)
```

---

## How It's Used in Admin Panel

### File: `src/pages/AdminPanel.jsx`

```javascript
import { 
  fetchProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from "../Api/productApi";

// Load products
async function loadProducts() {
  const data = await fetchProducts();
  setProducts(data);
}

// Add product
async function handleSave() {
  await createProduct(productData);
  await loadProducts();
}

// Edit product
async function handleSave() {
  await updateProduct(editingId, productData);
  await loadProducts();
}

// Delete product
async function handleDelete(id) {
  await deleteProduct(id);
  await loadProducts();
}
```

---

## Your Backend Endpoints

Your Spring Boot controller already has these endpoints:

```
GET    /api/products              → Get all products
POST   /api/products              → Create product
PUT    /api/products/{id}         → Update product
DELETE /api/products/{id}         → Delete product
GET    /api/products/{id}         → Get single product
GET    /api/products/category/{category} → Get by category
GET    /api/products/search?q=... → Search products
```

---

## Data Format

### When Creating/Updating Product:

```javascript
{
  "name": "Cough Syrup",
  "category": "COLD_COUGH",
  "price": 120.00,
  "description": "Effective cough relief",
  "stock": 50,
  "imageUrl": "https://..."
}
```

---

## If Backend is on Different Port

Edit `src/Api/productApi.js` line 2:

```javascript
// Change this:
const BASE_URL = "http://localhost:8080/api/products";

// To your backend URL:
const BASE_URL = "http://your-backend-url:port/api/products";
```

Example:
```javascript
const BASE_URL = "http://192.168.1.100:8080/api/products";
```

---

## Troubleshooting

### "Failed to fetch products"
- Check backend is running
- Check CORS is enabled
- Check BASE_URL is correct

### "CORS policy error"
- Add CorsConfig.java to Spring Boot
- Restart backend

### "Failed to save product"
- Check all required fields are filled
- Check backend logs

---

## Summary

1. ✅ Add CorsConfig.java to Spring Boot
2. ✅ Start backend: `mvn spring-boot:run`
3. ✅ Start frontend: `npm run dev`
4. ✅ Test admin panel
5. ✅ Done! 🎉

**All API calls go through `src/Api/productApi.js`**
