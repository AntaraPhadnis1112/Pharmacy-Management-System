import React, { useState, useEffect } from "react";
import { Navbar, Container, Button, Nav, Badge } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUser, logout, isLoggedIn } from "../Api/authApi";
import { getCart } from "../Api/cartApi";


export function NavbarHeader() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [isLogged, setIsLogged] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    checkLoginStatus();
    const interval = setInterval(checkLoginStatus, 5000); // Reduced frequency

    const handleCartUpdate = () => {
      if (isLogged && user?.role === "CUSTOMER") {
        loadCartCount();
      }
    };
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => {
      clearInterval(interval);
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, [location]);

  function checkLoginStatus() {
    const currentUser = getUser();
    const logged = isLoggedIn();
    setUser(currentUser);
    setIsLogged(logged);

    if (logged && currentUser?.role === "CUSTOMER") {
      loadCartCount();
    }
  }

  async function loadCartCount() {
    try {
      const cart = await getCart();
      const count = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
      setCartCount(count);
    } catch (err) {
      setCartCount(0);
    }
  }
  function handleLogout() {
    logout();
    setUser(null);
    setIsLogged(false);
    setCartCount(0);
    navigate("/");
  }

  return (
    <Navbar bg="light" className="shadow-sm sticky-top">
      <Container fluid>
        <Link to="/" className="navbar-brand text-decoration-none fw-bold fs-5">
          💊 Pharma Store
        </Link>
        <Nav className="ms-auto gap-2">
          <Link to="/about" className="btn btn-outline-secondary btn-sm">About</Link>
          <Link to="/contact" className="btn btn-outline-secondary btn-sm">Contact</Link>

          {isLogged && user ? (
            <>
              {user.role === "ADMIN" ? (
                <>
                  <Link to="/admin" className="btn btn-outline-primary btn-sm">⚙️ Admin</Link>
                  <Link to="/order-history" className="btn btn-outline-secondary btn-sm">📜 All Orders</Link>
                  <span className="btn btn-sm">👤 {user.email}</span>
                  <Button variant="danger" size="sm" onClick={handleLogout}>Logout</Button>
                </>
              ) : (
                <>
                  <Link to="/cart" className="btn btn-outline-primary btn-sm position-relative">
                    🛒 Cart
                    {cartCount > 0 && <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle">{cartCount}</Badge>}
                  </Link>
                  <Link to="/order-history" className="btn btn-outline-secondary btn-sm">📜 Order History</Link>
                  <span className="btn btn-sm">👤 {user.email}</span>
                  <Button variant="danger" size="sm" onClick={handleLogout}>Logout</Button>
                </>
              )}
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary btn-sm">🔐 Login</Link>
              <Link to="/signup" className="btn btn-outline-primary btn-sm">Sign Up</Link>
            </>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}
