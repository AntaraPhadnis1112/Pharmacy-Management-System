import React from "react";
import { Container, Row, Col } from "react-bootstrap";

// Footer component displays company information and links
export function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <Container>
        <Row>
          {/* Company info */}
          <Col md={3} className="mb-3">
            <h5>Pharma Store</h5>
            <p className="small text-white-50">
              Your trusted online pharmacy for quality medicines and healthcare products.
            </p>
          </Col>

          {/* Quick links */}
          <Col md={3} className="mb-3">
            <h6>Quick Links</h6>
            <ul className="list-unstyled small">
              <li><a href="/about" className="text-white-50 text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-white-50 text-decoration-none">Contact</a></li>
              <li><a href="#" className="text-white-50 text-decoration-none">FAQs</a></li>
            </ul>
          </Col>

          {/* Policies */}
          <Col md={3} className="mb-3">
            <h6>Policies</h6>
            <ul className="list-unstyled small">
              <li><a href="/" className="text-white-50 text-decoration-none">Privacy Policy</a></li>
              <li><a href="/" className="text-white-50 text-decoration-none">Terms & Conditions</a></li>
              <li><a href="/" className="text-white-50 text-decoration-none">Return Policy</a></li>
            </ul>
          </Col>

          {/* Contact info */}
          <Col md={3} className="mb-3">
            <h6>Contact Us</h6>
            <p className="small text-white-50">
              Email: <a href="mailto:info@pharmastore.com" className="text-white-50">info@pharmastore.com</a><br />
              Phone: <a href="tel:+911234567890" className="text-white-50">+91 123-456-7890</a>
            </p>
          </Col>
        </Row>

        {/* Copyright */}
        <hr className="bg-secondary" />
        <div className="text-center text-muted small">
          <p>&copy; 2024 Pharma Store. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
