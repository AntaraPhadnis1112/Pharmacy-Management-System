import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getCart } from "../Api/cartApi";
import { placeOrder } from "../Api/orderApi";
import { isLoggedIn } from "../Api/authApi";

export function CheckoutPage() {
  const [cart, setCart] = useState({ items: [] });
  const [cartLoading, setCartLoading] = useState(true);
  const [formData, setFormData] = useState({ address: "", city: "", pincode: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }
    loadCart();
  }, []);

  async function loadCart() {
    try {
      setCartLoading(true);
      const data = await getCart();
      setCart(data || { items: [] });
    } catch (err) {
      setError("Failed to load cart");
      setCart({ items: [] });
    } finally {
      setCartLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const order = await placeOrder({
        shippingAddress: formData.address,
        city: formData.city,
        pincode: formData.pincode,
        phone: formData.phone,
      });

      // Clear cart after successful order
      window.dispatchEvent(new Event('cartUpdated'));

      navigate(`/order-history`);
    } catch (err) {
      console.error('Order placement error:', err);
      if (err.message.includes('Authentication')) {
        setError("Please login again to place order");
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(err.message || "Failed to place order");
      }
      setLoading(false);
    }
  }

  if (cartLoading) return <Container className="py-5">Loading cart...</Container>;

  if (!cart.items || cart.items.length === 0) {
    return (
      <Container className="py-5">
        <Alert variant="info">Your cart is empty. <a href="/">Continue shopping</a></Alert>
      </Container>
    );
  }

  const total = cart.total || cart.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

  return (
    <Container className="py-5">
      <h1 className="mb-4">Checkout</h1>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col md={8}>
          <div className="card p-4 mb-4">
            <h5>Shipping Address</h5>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control type="text" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>City</Form.Label>
                <Form.Control type="text" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Pincode</Form.Label>
                <Form.Control type="text" value={formData.pincode} onChange={(e) => setFormData({ ...formData, pincode: e.target.value })} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
              </Form.Group>
              <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                {loading ? "Placing Order..." : "Place Order"}
              </Button>
            </Form>
          </div>
        </Col>

        <Col md={4}>
          <div className="card p-4">
            <h5>Order Summary</h5>
            <hr />
            {cart.items?.map((item) => (
              <div key={item.itemId} className="d-flex justify-content-between mb-2 small">
                <span>{item.productName} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
