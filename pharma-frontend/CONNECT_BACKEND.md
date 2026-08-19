# 🔗 Quick Backend Connection Guide

## What You Need to Do

### 1. Add CORS to Spring Boot (REQUIRED)

Create a new file: `CorsConfig.java`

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

### 2. Start Your Spring Boot Backend

```bash
mvn spring-boot:run
```

Backend will run on: `http://localhost:8080`

### 3. Start React Frontend

```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

### 4. Test Connection

1. Open http://localhost:5173
2. Click ⚙️ Admin button
3. Click ➕ Add New Product
4. Fill form and click "Add Product"
5. Product should appear in table

## API Endpoints Your Frontend Uses

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/products | Get all products |
| POST | /api/products | Create product |
| PUT | /api/products/{id} | Update product |
| DELETE | /api/products/{id} | Delete product |

## Form Fields Sent to Backend

```javascript
{
  "name": "Product Name",
  "category": "COLD_COUGH",  // Enum value
  "price": 120.00,
  "description": "Description",
  "stock": 50,
  "imageUrl": "https://..."
}
```

## Category Enum Values

Use these exact values for category:

```
COLD_COUGH
DIABETES_CARE
PAIN_RELIEF
SKIN_CARE
DIGESTIVE_HEALTH
WOMENS_HEALTH
MENS_HEALTH
BABY_CARE
AYURVEDIC
HOMEOPATHIC
PERSONAL_CARE
```

## If Backend is on Different Port

Edit `src/pages/AdminPanel.jsx` line 24:

```javascript
// Change this:
const API_BASE_URL = "http://localhost:8080/api/products";

// To your backend URL:
const API_BASE_URL = "http://your-backend-url:port/api/products";
```

## Troubleshooting

### "Failed to fetch products"
- Check backend is running
- Check CORS is enabled
- Check API_BASE_URL is correct

### "CORS policy error"
- Add CORS configuration to Spring Boot
- Restart backend

### "Failed to save product"
- Check all required fields are filled
- Check category enum value is correct
- Check backend logs

## That's It!

Your frontend is now connected to your Spring Boot backend! 🎉

All CRUD operations will work with your database.
