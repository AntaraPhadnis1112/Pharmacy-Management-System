import React, { useState, useEffect } from "react";
import { Container, Table, Button, Alert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { getAllOrders } from "../Api/orderApi";
import { getUser } from "../Api/authApi";

export function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      const data = await getAllOrders();

      if (user.role === "ADMIN") {
        // Admin sees ALL orders
        setOrders(data);
      } else {
        // Customer sees only their own orders
        const storageKey = `orders_${user.email}`;
        const myOrderIds = JSON.parse(localStorage.getItem(storageKey) || "[]");
        const userOrders = data.filter(order => myOrderIds.includes(order.id));
        setOrders(userOrders);
      }
    } catch (err) {
      setError("Failed to load orders");
    }
  }

  return (
    <Container className="py-5">
      <h1 className="mb-4">Order History</h1>
      {error && <Alert variant="danger">{error}</Alert>}

      {orders.length === 0 ? (
        <Alert variant="info">No orders yet. <Link to="/">Start shopping</Link></Alert>
      ) : (
        <Table striped bordered>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{new Date(order.orderDate || order.createdAt).toLocaleDateString()}</td>
                <td>₹{order.totalAmount}</td>
                <td><span className="badge bg-success">{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
