# 🔗 Backend Integration Guide - Spring Boot

## Overview

Your React frontend is now connected to your Spring Boot backend API.

## Backend Configuration

### 1. Enable CORS (Important!)

Your Spring Boot backend needs to allow requests from React frontend.

**Add this to your Spring Boot application:**

```java
// In your main application class or configuration class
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

Or add to `application.properties`:

```properties
server.port=8080
```

## Frontend Configuration

### API Base URL

The frontend is configured to connect to:

```
http://localhost:8080/api/products
```

**Location:** `src/pages/AdminPanel.jsx` line 24

```javascript
const API_BASE_URL = "http://localhost:8080/api/products";
```

### Change API URL

If your backend runs on different port/host:

```javascript
// Change this line in AdminPanel.jsx
const API_BASE_URL = "http://your-backend-url:port/api/products";
```

## API Endpoints Used

Your frontend uses these endpoints:

### 1. Get All Products
```
GET /api/products
Response: List<ProductDto>
```

### 2. Create Product
```
POST /api/products
Body: {
  "name": "string",
  "category": "COLD_COUGH",
  "price": 120.00,
  "description": "string",
  "stock": 50,
  "imageUrl": "string"
}
Response: ProductDto
```

### 3. Update Product
```
PUT /api/products/{id}
Body: {
  "name": "string",
  "category": "COLD_COUGH",
  "price": 120.00,
  "description": "string",
  "stock": 50,
  "imageUrl": "string"
}
Response: ProductDto
```

### 4. Delete Product
```
DELETE /api/products/{id}
Response: 204 No Content
```

### 5. Get Product by ID
```
GET /api/products/{id}
Response: ProductDto
```

### 6. Get Products by Category
```
GET /api/products/category/{category}
Response: List<ProductDto>
```

### 7. Search Products
```
GET /api/products/search?q=keyword
Response: List<ProductDto>
```

## Product Entity Mapping

### Your Entity Fields
```java
private String name;
private String description;
private Double price;
private String imageUrl;
private ProductCategory category;
private Integer stock;
```

### Frontend Form Fields
```javascript
{
  name: "",           // String
  category: "",       // ProductCategory enum
  price: "",          // Double
  description: "",    // String
  stock: "",          // Integer
  imageUrl: ""        // String
}
```

## ProductCategory Enum

Your backend uses enum for categories. Map them:

```java
public enum ProductCategory {
    COLD_COUGH,
    DIABETES_CARE,
    PAIN_RELIEF,
    SKIN_CARE,
    DIGESTIVE_HEALTH,
    WOMENS_HEALTH,
    MENS_HEALTH,
    BABY_CARE,
    AYURVEDIC,
    HOMEOPATHIC,
    PERSONAL_CARE
}
```

### Frontend Category Mapping

In `src/data/mockData.js`, categories use slugs:

```javascript
{ id: 1, name: "Cold & Cough", slug: "cold-cough", icon: "🤧" }
```

When sending to backend, convert slug to enum:

```javascript
// Mapping function
function slugToEnum(slug) {
  const mapping = {
    "cold-cough": "COLD_COUGH",
    "diabetes-care": "DIABETES_CARE",
    "pain-relief": "PAIN_RELIEF",
    "skin-care": "SKIN_CARE",
    "digestive-health": "DIGESTIVE_HEALTH",
    "womens-health": "WOMENS_HEALTH",
    "mens-health": "MENS_HEALTH",
    "baby-care": "BABY_CARE",
    "ayurvedic": "AYURVEDIC",
    "homeopathic": "HOMEOPATHIC",
    "personal-care": "PERSONAL_CARE"
  };
  return mapping[slug];
}
```

## Step-by-Step Setup

### Step 1: Start Spring Boot Backend

```bash
# In your Spring Boot project directory
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

### Step 2: Enable CORS

Add CORS configuration to your Spring Boot application (see above).

### Step 3: Start React Frontend

```bash
# In your React project directory
npm run dev
```

Frontend runs on: `http://localhost:5173`

### Step 4: Test Connection

1. Open http://localhost:5173
2. Click ⚙️ Admin
3. Try adding a product
4. Check if it appears in the table

## Troubleshooting

### Error: "Failed to fetch products"

**Cause:** Backend not running or CORS not enabled

**Solution:**
1. Check backend is running on port 8080
2. Add CORS configuration
3. Check API_BASE_URL is correct

### Error: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Cause:** CORS not configured on backend

**Solution:** Add CORS configuration to Spring Boot

### Error: "Failed to save product"

**Cause:** Validation error or wrong data format

**Solution:**
1. Check all required fields are filled
2. Verify category enum value
3. Check backend logs for error details

### Products not showing

**Cause:** API returning empty list or error

**Solution:**
1. Check backend database has products
2. Verify GET /api/products endpoint works
3. Check browser console for errors

## Testing with Postman

Test your API endpoints with Postman:

### 1. Get All Products
```
GET http://localhost:8080/api/products
```

### 2. Create Product
```
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "name": "Test Product",
  "category": "COLD_COUGH",
  "price": 100.00,
  "description": "Test description",
  "stock": 50,
  "imageUrl": "https://example.com/image.jpg"
}
```

### 3. Update Product
```
PUT http://localhost:8080/api/products/1
Content-Type: application/json

{
  "name": "Updated Product",
  "category": "COLD_COUGH",
  "price": 150.00,
  "description": "Updated description",
  "stock": 75,
  "imageUrl": "https://example.com/image.jpg"
}
```

### 4. Delete Product
```
DELETE http://localhost:8080/api/products/1
```

## Frontend Code Changes Made

### AdminPanel.jsx Updates

1. **Added API_BASE_URL:**
   ```javascript
   const API_BASE_URL = "http://localhost:8080/api/products";
   ```

2. **Fetch products on mount:**
   ```javascript
   useEffect(() => {
     fetchProducts();
   }, []);
   ```

3. **API calls for CRUD:**
   - `fetchProducts()` - GET all products
   - `handleSave()` - POST (create) or PUT (update)
   - `handleDelete()` - DELETE product

4. **Form fields match entity:**
   - name, category, price, description, stock, imageUrl

5. **Error handling:**
   - Try-catch blocks
   - Error alerts
   - Loading states

## Environment Variables (Optional)

For production, use environment variables:

```javascript
// Create .env file
VITE_API_BASE_URL=http://localhost:8080/api/products

// Use in code
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
```

## Security Notes

⚠️ **Important for Production:**

1. Use HTTPS instead of HTTP
2. Implement authentication (JWT tokens)
3. Add request validation
4. Use environment variables for API URL
5. Implement rate limiting
6. Add input sanitization
7. Use CORS carefully (don't allow all origins)

## Next Steps

1. ✅ Enable CORS on backend
2. ✅ Start Spring Boot backend
3. ✅ Start React frontend
4. ✅ Test admin panel
5. ✅ Add/Edit/Delete products
6. ✅ Verify data in backend database

## Support

If you have issues:

1. Check backend logs
2. Check browser console (F12)
3. Test API with Postman
4. Verify CORS configuration
5. Check API_BASE_URL is correct

---

**Backend integration complete!** 🚀
