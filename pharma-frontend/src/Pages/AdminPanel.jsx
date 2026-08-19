import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Form, Table, Modal, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { categories } from "../categories";
import { fetchProducts, createProduct, updateProduct, deleteProduct, uploadImage } from "../Api/productApi";
import { getUser, logout } from "../Api/authApi";

const categoryMap = {
  "cold-and-cough": "COLD_AND_COUGH",
  "diabetes-care": "DIABETES_CARE",
  "pain-relief": "PAIN_RELIEF",
  "skin-care": "SKIN_CARE",
};

export function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    stock: "",
    imageUrl: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    if (!user || user.role !== "ADMIN") {
      navigate("/login");
      return;
    }
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      const data = await fetchProducts();
      setProducts(data || []);
    } catch (err) {
      setError("Error loading products");
    }
  }

  function handleInputChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSave() {
    if (!formData.name || !formData.category || !formData.price) {
      alert("Fill all required fields");
      return;
    }

    try {
      let imageUrl = formData.imageUrl;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const productData = {
        name: formData.name,
        category: categoryMap[formData.category],
        price: parseFloat(formData.price),
        description: formData.description,
        stock: parseInt(formData.stock) || 0,
        imageUrl: imageUrl || "https://via.placeholder.com/200?text=" + formData.name,
      };

      if (editingId) {
        await updateProduct(editingId, productData);
      } else {
        await createProduct(productData);
      }

      await loadProducts();
      resetForm();
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(product) {
    const slug = Object.keys(categoryMap).find(k => categoryMap[k] === product.category);
    setFormData({
      name: product.name,
      category: slug || "",
      price: product.price,
      description: product.description,
      stock: product.stock,
      imageUrl: product.imageUrl,
    });
    setEditingId(product.id);
    setShowModal(true);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  function resetForm() {
    setFormData({ name: "", category: "", price: "", description: "", stock: "", imageUrl: "" });
    setImageFile(null);
    setEditingId(null);
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <Container fluid className="py-4">
      {error && <Alert variant="danger" onClose={() => setError(null)} dismissible>{error}</Alert>}

      <Row className="mb-4">
        <Col>
          <h1>📊 Admin Panel</h1>
          <p className="text-muted">Welcome, {user?.email}</p>
        </Col>
        <Col className="text-end">
          <Link to="/" className="btn btn-secondary me-2">← Back</Link>
          <Button variant="success" onClick={() => { resetForm(); setShowModal(true); }} className="me-2">➕ Add Product</Button>
          <Button variant="danger" onClick={handleLogout}>Logout</Button>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={3}><div className="bg-primary text-white p-3 rounded"><h5>Total</h5><h2>{products.length}</h2></div></Col>
        <Col md={3}><div className="bg-success text-white p-3 rounded"><h5>Categories</h5><h2>{categories.length}</h2></div></Col>
        <Col md={3}><div className="bg-info text-white p-3 rounded"><h5>Stock</h5><h2>{products.reduce((s, p) => s + (p.stock || 0), 0)}</h2></div></Col>
        <Col md={3}><div className="bg-warning text-white p-3 rounded"><h5>Products</h5><h2>{products.length}</h2></div></Col>
      </Row>

      <div className="table-responsive">
        <Table striped bordered hover>
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>₹{p.price}</td>
                  <td>{p.stock}</td>
                  <td>
                    <Button variant="warning" size="sm" onClick={() => handleEdit(p)} className="me-2">✏️</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>🗑️</Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="6" className="text-center">No products</td></tr>
            )}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingId ? "Edit" : "Add"} Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name *</Form.Label>
              <Form.Control type="text" name="name" value={formData.name} onChange={handleInputChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category *</Form.Label>
              <Form.Select name="category" value={formData.category} onChange={handleInputChange}>
                <option value="">Select</option>
                {categories.map((c) => <option key={c} value={c.toLowerCase().replace(/_/g, '-')}>{c.replace(/_/g, ' ')}</option>)}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price *</Form.Label>
              <Form.Control type="number" name="price" value={formData.price} onChange={handleInputChange} step="0.01" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Stock</Form.Label>
              <Form.Control type="number" name="stock" value={formData.stock} onChange={handleInputChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Image</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" name="description" value={formData.description} onChange={handleInputChange} rows={3} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>{editingId ? "Update" : "Add"}</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

/*
"digestive-health": "DIGESTIVE_HEALTH",
"womens-health": "WOMENS_HEALTH",
  "mens-health": "MENS_HEALTH",
  "baby-care": "BABY_CARE",
  "ayurvedic": "AYURVEDIC",
  "homeopathic": "HOMEOPATHIC",
  "personal-care": "PERSONAL_CARE",
  "health-conditions": "HEALTH_CONDITIONS",
*/