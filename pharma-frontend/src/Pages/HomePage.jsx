import React, { useState, useEffect } from "react";
import { Container, Row, Col, Carousel } from "react-bootstrap";
import { ProductCard } from "../Components/ProductCard";
import { categories } from "../data/mockData";
import { fetchProducts } from "../Api/productApi";

const categoryMap = {
  "cold-and-cough": "COLD_AND_COUGH",
  "diabetes-care": "DIABETES_CARE",
  "pain-relief": "PAIN_RELIEF",
  "skin-care": "SKIN_CARE",
  "digestive-health": "DIGESTIVE_HEALTH",
};

const banners = [
  { id: 1, title: "Quality Medicines", subtitle: "Trusted by millions", color: "#007bff" },
  { id: 2, title: "Fast Delivery", subtitle: "Get medicines at your doorstep", color: "#28a745" },
  { id: 3, title: "Best Prices", subtitle: "Affordable healthcare for all", color: "#ffc107" },
  { id: 4, title: "Expert Support", subtitle: "24/7 customer care", color: "#dc3545" },
];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
    const interval = setInterval(loadProducts, 5000);
    return () => clearInterval(interval);
  }, []);

  async function loadProducts() {
    try {
      const data = await fetchProducts();
      setProducts(data || []);
    } catch (err) {
      console.error("Error loading products:", err);
      setProducts([]);
    }
  }

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products.slice(0, 12);

  return (
    <>
      {/* Carousel Banner */}
      <Carousel className="mb-5" interval={3000}>
        {banners.map((banner) => (
          <Carousel.Item key={banner.id}>
            <div style={{ backgroundColor: banner.color, height: "300px", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
              <div className="text-center">
                <h1 className="display-4 fw-bold">{banner.title}</h1>
                <p className="fs-5">{banner.subtitle}</p>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <Container fluid className="px-4 pb-5">
        {/* Categories Section */}
        <div className="mb-5">
          <h2 className="mb-4 fw-bold">Shop by Category</h2>
          <div style={{ overflowX: "auto", paddingBottom: "10px" }}>
            <div style={{ display: "flex", gap: "8px", minWidth: "min-content" }}>
              <div
                onClick={() => setSelectedCategory(null)}
                className={`p-3 rounded text-center flex-shrink-0 ${selectedCategory === null ? "bg-primary text-white" : "bg-light border"}`}
                style={{ minWidth: "110px", cursor: "pointer", transition: "all 0.3s" }}
              >
                <div className="fs-5 mb-2">📦</div>
                <div className="small fw-bold">All</div>
              </div>

              {categories.map((category) => (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(categoryMap[category.slug])}
                  className={`p-3 rounded text-center flex-shrink-0 ${selectedCategory === categoryMap[category.slug] ? "bg-primary text-white" : "bg-light border"}`}
                  style={{ minWidth: "110px", cursor: "pointer", transition: "all 0.3s" }}
                >
                  <div className="fs-5 mb-2">{category.icon}</div>
                  <div className="small fw-bold">{category.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div>
          <div className="mb-4">
            <h2 className="fw-bold">{selectedCategory ? `${categories.find((c) => categoryMap[c.slug] === selectedCategory)?.name}` : "All Products"}</h2>
            <p className="text-muted">Showing {filteredProducts.length} product(s)</p>
          </div>

          <Row className="g-3">
            {filteredProducts.map((product) => (
              <Col key={product.id} lg={2} md={3} sm={4} xs={6}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </>
  );
}
