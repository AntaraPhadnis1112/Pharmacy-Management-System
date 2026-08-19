# 🚀 Complete Setup Steps - Backend Integration

## Overview

```
Your Spring Boot Backend (Port 8080)
            ↕ (API Calls)
React Frontend (Port 5173)
```

## Step 1: Add CORS to Spring Boot

### Create File: `CorsConfig.java`

Location: `src/main/java/com/pharmaproject/config/CorsConfig.java`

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

### Why?
- Allows React frontend to make requests to Spring Boot backend
- Without this, you'll get CORS errors

## Step 2: Start Spring Boot Backend

### Terminal 1: Backend

```bash
cd your-spring-boot-project
mvn spring-boot:run
```

**Expected Output:**
```
Started YourApplication in X seconds
Tomcat started on port(s): 8080
```

**Backend URL:** `http://localhost:8080`

## Step 3: Start React Frontend

### Terminal 2: Frontend

```bash
cd pharma
npm run dev
```

**Expected Output:**
```
VITE v7.2.4  ready in XXX ms

➜  Local:   http://localhost:5173/
```

**Frontend URL:** `http://localhost:5173`

## Step 4: Test Connection

### In Browser:

1. Open `http://localhost:5173`
2. Click **⚙️ Admin** button
3. You should see admin panel with empty products table
4. Click **➕ Add New Product**
5. Fill form:
   ```
   Name: Cough Syrup
   Category: Cold & Cough
   Price: 120
   Stock: 50
   Description: Effective cough relief
   Image URL: (leave empty)
   ```
6. Click **Add Product**
7. Product should appear in table

### If It Works:
✅ Backend and frontend are connected!

### If It Doesn't Work:
See Troubleshooting section below

## Step 5: Test All CRUD Operations

### Create (Add)
- Click ➕ Add New Product
- Fill form
- Click "Add Product"
- ✅ Product appears in table

### Read (View)
- Products automatically load in table
- ✅ All products visible

### Update (Edit)
- Click ✏️ Edit on any product
- Change a field (e.g., price)
- Click "Update Product"
- ✅ Product updated in table

### Delete (Remove)
- Click 🗑️ Delete on any product
- Confirm deletion
- ✅ Product removed from table

## Step 6: Verify in Database

### Check Backend Database

```sql
SELECT * FROM products;
```

You should see the products you added from the frontend.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                   React Frontend                        │
│              (http://localhost:5173)                    │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Admin Panel                                     │  │
│  │  • Add Product                                   │  │
│  │  • Edit Product                                  │  │
│  │  • Delete Product                                │  │
│  │  • View Products                                 │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                         ↕ (HTTP Requests)
                    (CORS Enabled)
┌─────────────────────────────────────────────────────────┐
│              Spring Boot Backend                        │
│              (http://localhost:8080)                    │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │  ProductController                              │  │
│  │  • POST /api/products (Create)                   │  │
│  │  • GET /api/products (Read All)                  │  │
│  │  • PUT /api/products/{id} (Update)               │  │
│  │  • DELETE /api/products/{id} (Delete)            │  │
│  └──────────────────────────────────────────────────┘  │
│                         ↕                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Database (MySQL/PostgreSQL)                     │  │
│  │  • products table                                │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

### Adding a Product

```
1. User fills form in Admin Panel
   ↓
2. User clicks "Add Product"
   ↓
3. Frontend sends POST request:
   POST http://localhost:8080/api/products
   {
     "name": "Cough Syrup",
     "category": "COLD_COUGH",
     "price": 120.00,
     "description": "...",
     "stock": 50,
     "imageUrl": "..."
   }
   ↓
4. Spring Boot receives request
   ↓
5. ProductController.createProduct() called
   ↓
6. ProductService.createproduct() called
   ↓
7. Product saved to database
   ↓
8. Response sent back to frontend
   ↓
9. Frontend updates products table
   ↓
10. User sees new product in table
```

## Troubleshooting

### Problem 1: "Failed to fetch products"

**Cause:** Backend not running

**Solution:**
```bash
# Terminal 1
cd your-spring-boot-project
mvn spring-boot:run
```

Check output shows: `Tomcat started on port(s): 8080`

### Problem 2: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Cause:** CORS not configured

**Solution:**
1. Add CorsConfig.java (see Step 1)
2. Restart Spring Boot backend
3. Refresh browser

### Problem 3: "Failed to save product"

**Cause:** Validation error or wrong data

**Solution:**
1. Check all required fields are filled
2. Check category is selected
3. Check price is a number
4. Check backend logs for error

### Problem 4: Products not showing

**Cause:** API returning empty list

**Solution:**
1. Check database has products
2. Test API with Postman:
   ```
   GET http://localhost:8080/api/products
   ```
3. Check browser console (F12) for errors

### Problem 5: "Cannot read property 'map' of undefined"

**Cause:** API response format wrong

**Solution:**
1. Check API returns array: `[{...}, {...}]`
2. Not object: `{...}`
3. Check backend response format

## Testing with Postman

### 1. Get All Products
```
GET http://localhost:8080/api/products
```

### 2. Create Product
```
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "name": "Paracetamol",
  "category": "PAIN_RELIEF",
  "price": 45.00,
  "description": "Pain reliever",
  "stock": 100,
  "imageUrl": "https://..."
}
```

### 3. Update Product
```
PUT http://localhost:8080/api/products/1
Content-Type: application/json

{
  "name": "Paracetamol Updated",
  "category": "PAIN_RELIEF",
  "price": 50.00,
  "description": "Updated",
  "stock": 150,
  "imageUrl": "https://..."
}
```

### 4. Delete Product
```
DELETE http://localhost:8080/api/products/1
```

## Checklist

### Backend Setup
- [ ] CorsConfig.java created
- [ ] Spring Boot running on port 8080
- [ ] Database running
- [ ] ProductController has all endpoints
- [ ] ProductService has all methods

### Frontend Setup
- [ ] AdminPanel.jsx updated
- [ ] npm install completed
- [ ] npm run dev started on port 5173
- [ ] API_BASE_URL is correct

### Testing
- [ ] Can add product
- [ ] Can view products
- [ ] Can edit product
- [ ] Can delete product
- [ ] Data appears in database

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 8080 already in use | Change port in application.properties |
| Port 5173 already in use | npm run dev will use next available port |
| CORS error | Add CorsConfig.java and restart backend |
| Products not loading | Check backend is running and database has data |
| Add product fails | Check all required fields are filled |
| Delete product fails | Check product ID exists |

## Next Steps

1. ✅ Add CorsConfig.java
2. ✅ Start backend
3. ✅ Start frontend
4. ✅ Test admin panel
5. ✅ Add/Edit/Delete products
6. ✅ Verify in database
7. ✅ Deploy to production

## Production Deployment

When deploying to production:

1. Change API_BASE_URL to production backend URL
2. Use HTTPS instead of HTTP
3. Add authentication (JWT tokens)
4. Update CORS to allow production domain
5. Add environment variables
6. Enable rate limiting
7. Add logging and monitoring

---

**You're all set!** 🎉

Your React frontend is now connected to your Spring Boot backend!
