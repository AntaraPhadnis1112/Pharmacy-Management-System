# 🐛 Debug CRUD Operations

## How to Check What's Wrong

### Step 1: Open Browser Console

Press **F12** → Click **Console** tab

### Step 2: Check Logs

When you perform an action (Add/Edit/Delete), you'll see logs like:

```
Creating product: {name: "...", category: "...", ...}
Create response status: 201
Create response: {id: 1, name: "...", ...}
```

### Step 3: Look for Errors

Common errors:

```
Error creating product: HTTP 400: ...
Error creating product: HTTP 500: ...
Error creating product: Failed to fetch
```

---

## Common Issues & Solutions

### Issue 1: "Failed to fetch"

**Cause:** Backend not running or CORS not enabled

**Check:**
1. Is backend running? `mvn spring-boot:run`
2. Is it on port 8080?
3. Is CORS enabled? (CorsConfig.java added?)

**Fix:**
```bash
# Terminal 1
mvn spring-boot:run

# Terminal 2
npm run dev
```

---

### Issue 2: "HTTP 400" Error

**Cause:** Invalid data format

**Check in console:**
- What data is being sent?
- Are all required fields filled?
- Is category correct?

**Fix:**
- Ensure category is one of: `COLD_COUGH`, `DIABETES_CARE`, etc.
- Ensure price is a number
- Ensure name is not empty

---

### Issue 3: "HTTP 404" Error

**Cause:** Wrong endpoint URL

**Check:**
- Is BASE_URL correct in `src/Api/productApi.js`?
- Should be: `http://localhost:8080/api/products`

**Fix:**
```javascript
// In src/Api/productApi.js line 2
const BASE_URL = "http://localhost:8080/api/products";
```

---

### Issue 4: "HTTP 500" Error

**Cause:** Backend error

**Check:**
- Look at Spring Boot console for error message
- Check database connection
- Check ProductService implementation

**Fix:**
- Check backend logs
- Verify database is running
- Verify ProductController endpoints exist

---

### Issue 5: Products Not Showing After Add

**Cause:** Response format wrong

**Check in console:**
- What does the response look like?
- Is it an object or array?

**Fix:**
- Ensure backend returns the created product
- Ensure response is valid JSON

---

## Testing with Postman

### 1. Test GET All Products

```
GET http://localhost:8080/api/products
```

**Expected Response:**
```json
[
  {
    "id": 1,
    "name": "Product Name",
    "category": "COLD_COUGH",
    "price": 120.0,
    "stock": 50,
    "description": "...",
    "imageUrl": "..."
  }
]
```

### 2. Test POST Create Product

```
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "name": "Test Product",
  "category": "COLD_COUGH",
  "price": 100.0,
  "stock": 50,
  "description": "Test",
  "imageUrl": "https://..."
}
```

**Expected Response:**
```json
{
  "id": 1,
  "name": "Test Product",
  "category": "COLD_COUGH",
  "price": 100.0,
  "stock": 50,
  "description": "Test",
  "imageUrl": "https://..."
}
```

### 3. Test PUT Update Product

```
PUT http://localhost:8080/api/products/1
Content-Type: application/json

{
  "name": "Updated Product",
  "category": "COLD_COUGH",
  "price": 150.0,
  "stock": 75,
  "description": "Updated",
  "imageUrl": "https://..."
}
```

### 4. Test DELETE Product

```
DELETE http://localhost:8080/api/products/1
```

**Expected Response:** 204 No Content

---

## Console Logs to Check

### When Adding Product:

```
Creating product: {name: "Cough Syrup", category: "COLD_COUGH", price: 120, ...}
Create response status: 201
Create response: {id: 1, name: "Cough Syrup", ...}
```

✅ If you see this, add is working!

### When Fetching Products:

```
Products fetched: [{id: 1, name: "Cough Syrup", ...}, ...]
```

✅ If you see this, fetch is working!

### When Updating Product:

```
Updating product: 1 {name: "Updated", ...}
Update response status: 200
Update response: {id: 1, name: "Updated", ...}
```

✅ If you see this, update is working!

### When Deleting Product:

```
Deleting product: 1
Delete response status: 204
```

✅ If you see this, delete is working!

---

## Step-by-Step Debug Process

### 1. Check Backend is Running

```bash
mvn spring-boot:run
```

Look for: `Tomcat started on port(s): 8080`

### 2. Check CORS is Enabled

In Spring Boot logs, you should see CORS configuration loaded.

### 3. Test API with Postman

- GET http://localhost:8080/api/products
- Should return array of products

### 4. Check Frontend Console

Press F12 → Console tab

### 5. Try Adding Product

- Click ➕ Add New Product
- Fill form
- Click "Add Product"
- Check console for logs

### 6. Check Response

Look for:
- `Creating product: {...}`
- `Create response status: 201`
- `Create response: {...}`

### 7. If Error

Look for error message in console and match with solutions above.

---

## Quick Checklist

- [ ] Backend running on port 8080
- [ ] CORS enabled (CorsConfig.java added)
- [ ] Frontend running on port 5173
- [ ] Can see console logs (F12)
- [ ] Postman GET /api/products works
- [ ] Postman POST /api/products works
- [ ] Admin panel shows products
- [ ] Can add product
- [ ] Can edit product
- [ ] Can delete product

---

## If Still Not Working

1. **Check backend logs** - Look for error messages
2. **Check browser console** - Look for error messages (F12)
3. **Test with Postman** - Verify API endpoints work
4. **Check database** - Verify data is being saved
5. **Restart both** - Kill and restart backend and frontend

---

## Contact Backend Team

If backend is not working:
- Check ProductController has all endpoints
- Check ProductService has all methods
- Check database connection
- Check entity fields match frontend

---

**Use this guide to debug CRUD operations!** 🔍
