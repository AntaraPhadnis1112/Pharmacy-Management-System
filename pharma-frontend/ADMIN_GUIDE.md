# 🛠️ Admin Panel Guide

## Overview

The Admin Panel allows you to manage all products with full CRUD operations (Create, Read, Update, Delete).

## Accessing Admin Panel

1. Click **⚙️ Admin** button in the navbar
2. You'll see the admin dashboard

## Admin Dashboard Layout

```
┌─────────────────────────────────────────────────────────┐
│  Admin Panel                    [← Back] [➕ Add New]    │
│  Manage products - Add, Edit, Delete                    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  [Total Products] [Categories] [Total Stock] [Avg Rating]
│        22              11           1500         4.4    │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Products Table:                                        │
│  ┌─────────────────────────────────────────────────┐   │
│  │ ID │ Name │ Category │ Price │ Stock │ Rating  │   │
│  ├─────────────────────────────────────────────────┤   │
│  │ 1  │ Cough Syrup │ cold-cough │ ₹120 │ 50 │ 4.5 │   │
│  │    │ [✏️ Edit] [🗑️ Delete]                      │   │
│  ├─────────────────────────────────────────────────┤   │
│  │ 2  │ Cold Relief │ cold-cough │ ₹85 │ 75 │ 4.2 │   │
│  │    │ [✏️ Edit] [🗑️ Delete]                      │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Features

### 1. Statistics Dashboard

Shows 4 key metrics:
- **Total Products**: Number of products in database
- **Categories**: Number of categories available
- **Total Stock**: Sum of all product stock quantities
- **Avg Rating**: Average rating of all products

### 2. Products Table

Displays all products with:
- Product ID
- Product Name
- Category
- Price
- Stock Quantity
- Rating
- Action buttons (Edit, Delete)

### 3. Add New Product

**Button**: ➕ Add New Product

**Form Fields**:
- Product Name * (required)
- Category * (required, dropdown)
- Price * (required)
- Original Price (optional)
- Stock (optional)
- Rating (optional, 0-5)
- Description (optional)

**Steps**:
1. Click ➕ Add New Product
2. Fill in the form
3. Click "Add Product"
4. Product appears in table

### 4. Edit Product

**Button**: ✏️ Edit (in each row)

**Steps**:
1. Click ✏️ Edit button
2. Form opens with current product data
3. Modify any field
4. Click "Update Product"
5. Changes saved in table

### 5. Delete Product

**Button**: 🗑️ Delete (in each row)

**Steps**:
1. Click 🗑️ Delete button
2. Confirmation dialog appears
3. Click "OK" to confirm
4. Product removed from table

## Form Validation

- Product Name is required
- Category is required
- Price is required
- Other fields are optional

If required fields are empty, you'll see an alert.

## Product Form Modal

```
┌──────────────────────────────────────┐
│  Add New Product                  [X]│
├──────────────────────────────────────┤
│                                      │
│  Product Name *                      │
│  [_____________________________]      │
│                                      │
│  Category *                          │
│  [Select Category ▼]                 │
│                                      │
│  Price *          Original Price     │
│  [_______]        [_______]          │
│                                      │
│  Stock            Rating             │
│  [_______]        [_______]          │
│                                      │
│  Description                         │
│  [_____________________________]      │
│  [_____________________________]      │
│  [_____________________________]      │
│                                      │
│  [Cancel]  [Add Product]             │
└──────────────────────────────────────┘
```

## Category Dropdown

Available categories:
- Cold & Cough
- Diabetes Care
- Pain Relief
- Skin Care
- Digestive Health
- Women's Health
- Men's Health
- Baby Care
- Ayurvedic
- Homeopathic
- Personal Care

## Example: Adding a Product

1. Click ➕ Add New Product
2. Fill form:
   - Name: "Vitamin C Tablets"
   - Category: "Vitamins & Supplements"
   - Price: 250
   - Original Price: 350
   - Stock: 100
   - Rating: 4.6
   - Description: "High potency vitamin C supplement"
3. Click "Add Product"
4. New product appears in table

## Example: Editing a Product

1. Find product in table
2. Click ✏️ Edit
3. Change price from 120 to 150
4. Click "Update Product"
5. Price updated in table

## Example: Deleting a Product

1. Find product in table
2. Click 🗑️ Delete
3. Confirm deletion
4. Product removed from table

## Tips

- Use meaningful product names
- Select correct category
- Set realistic prices
- Update stock when inventory changes
- Add helpful descriptions
- Keep ratings between 0-5

## Keyboard Shortcuts

- Tab: Move between form fields
- Enter: Submit form (when focused on button)
- Escape: Close modal

## Data Persistence

**Note**: Currently, products are stored in component state. This means:
- Changes are lost on page refresh
- To make it permanent, connect to backend API

## Backend Integration

To connect to your Spring Boot API:

1. Replace mock data with API calls
2. Update endpoints:
   - POST /api/products - Create
   - GET /api/products - Read all
   - GET /api/products/{id} - Read one
   - PUT /api/products/{id} - Update
   - DELETE /api/products/{id} - Delete

## Troubleshooting

**Q: Form won't submit?**
A: Check that required fields (Name, Category, Price) are filled

**Q: Changes not saved after refresh?**
A: Connect to backend API for persistence

**Q: Can't see new product?**
A: Scroll down in products table

**Q: Delete button not working?**
A: Confirm the deletion in the dialog

## Security Notes

- Admin panel should be protected with authentication
- Add role-based access control
- Validate all inputs on backend
- Use HTTPS in production

## Future Enhancements

- [ ] Product image upload
- [ ] Bulk import/export
- [ ] Advanced filtering
- [ ] Product search in admin
- [ ] Inventory alerts
- [ ] Sales analytics
- [ ] User management
- [ ] Audit logs

---

**Ready to manage products!** 🚀
