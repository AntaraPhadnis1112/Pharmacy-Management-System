# ✅ CRUD Operations Fix Checklist

## Before Testing CRUD

### Backend Setup

- [ ] CorsConfig.java created in Spring Boot
- [ ] Backend running: `mvn spring-boot:run`
- [ ] Backend on port 8080
- [ ] Database running
- [ ] ProductController has all endpoints
- [ ] ProductService has all methods

### Frontend Setup

- [ ] productApi.js exists: `src/Api/productApi.js`
- [ ] BASE_URL = "http://localhost:8080/api/products"
- [ ] AdminPanel.jsx imports productApi.js
- [ ] Frontend running: `npm run dev`
- [ ] Frontend on port 5173

---

## Testing CRUD Operations

### 1. Test GET (Fetch All Products)

**In Browser:**
1. Open http://localhost:5173
2. Click ⚙️ Admin
3. Check if products table loads

**In Console (F12):**
```
Products fetched: [...]
```

✅ If you see this, GET works!

---

### 2. Test POST (Add Product)

**In Browser:**
1. Click ➕ Add New Product
2. Fill form:
   - Name: "Test Product"
   - Category: "COLD_COUGH"
   - Price: 100
   - Stock: 50
   - Description: "Test"
3. Click "Add Product"

**In Console (F12):**
```
Creating product: {...}
Create response status: 201
Create response: {...}
```

✅ If you see this, POST works!

---

### 3. Test PUT (Edit Product)

**In Browser:**
1. Click ✏️ Edit on any product
2. Change price: 100 → 150
3. Click "Update Product"

**In Console (F12):**
```
Updating product: 1 {...}
Update response status: 200
Update response: {...}
```

✅ If you see this, PUT works!

---

### 4. Test DELETE (Remove Product)

**In Browser:**
1. Click 🗑️ Delete on any product
2. Click OK to confirm

**In Console (F12):**
```
Deleting product: 1
Delete response status: 204
```

✅ If you see this, DELETE works!

---

## If CRUD Not Working

### Step 1: Check Backend

```bash
mvn spring-boot:run
```

Look for: `Tomcat started on port(s): 8080`

### Step 2: Check CORS

Add CorsConfig.java to Spring Boot if not present.

### Step 3: Check Frontend

```bash
npm run dev
```

### Step 4: Check Console

Press **F12** → **Console** tab

### Step 5: Test with Postman

```
GET http://localhost:8080/api/products
```

### Step 6: Check Error Message

Look for error in console.

---

## Common Fixes

### Fix 1: "Failed to fetch"
Backend not running → `mvn spring-boot:run`

### Fix 2: "CORS policy error"
Add CorsConfig.java and restart backend

### Fix 3: "HTTP 400"
Invalid data → Check category, price, name

### Fix 4: "HTTP 404"
Wrong URL → Check BASE_URL in productApi.js

### Fix 5: "HTTP 500"
Backend error → Check Spring Boot console

---

## Quick Test

1. Start Backend: `mvn spring-boot:run`
2. Start Frontend: `npm run dev`
3. Open http://localhost:5173
4. Click ⚙️ Admin
5. Click ➕ Add New Product
6. Fill form and click "Add Product"
7. Check Console (F12) for logs
8. Check if product appears in table

✅ If all works, CRUD is fixed!
