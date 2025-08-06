import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaChartLine,
  FaWallet,
  FaExchangeAlt,
  FaShieldAlt,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <FaChartLine size={40} className="text-primary mb-3" />,
      title: "Real-time Analytics",
      description:
        "Track your portfolio performance with live market data and advanced analytics.",
    },
    {
      icon: <FaWallet size={40} className="text-success mb-3" />,
      title: "Portfolio Management",
      description:
        "Manage all your crypto holdings across multiple exchanges in one place.",
    },
    {
      icon: <FaExchangeAlt size={40} className="text-warning mb-3" />,
      title: "Unified Trading",
      description:
        "Execute trades across Binance, Coinbase, and other major exchanges.",
    },
    {
      icon: <FaShieldAlt size={40} className="text-danger mb-3" />,
      title: "Secure & Transparent",
      description:
        "Enterprise-grade security with OAuth 2.0 and JWT authentication.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Unified Cryptocurrency Portfolio Platform
              </h1>
              <p className="lead mb-4">
                Track, analyze, and trade your cryptocurrency portfolio across
                multiple exchanges with real-time data and advanced analytics.
              </p>
              <div className="d-flex gap-3">
                {user ? (
                  <Button
                    as={Link}
                    to="/dashboard"
                    size="lg"
                    variant="light"
                    className="px-4"
                  >
                    Go to Dashboard
                  </Button>
                ) : (
                  <>
                    <Button
                      as={Link}
                      to="/register"
                      size="lg"
                      variant="light"
                      className="px-4"
                    >
                      Get Started
                    </Button>
                    <Button
                      as={Link}
                      to="/login"
                      size="lg"
                      variant="outline-light"
                      className="px-4"
                    >
                      Sign In
                    </Button>
                  </>
                )}
              </div>
            </Col>
            <Col lg={6}>
              <div className="text-center">
                <img
                  src="https://via.placeholder.com/500x300/0d6efd/ffffff?text=Crypto+Dashboard"
                  alt="Dashboard Preview"
                  className="img-fluid rounded shadow"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold">Platform Features</h2>
              <p className="lead text-muted">
                Everything you need to manage your cryptocurrency portfolio
                effectively
              </p>
            </Col>
          </Row>
          <Row>
            {features.map((feature, index) => (
              <Col lg={3} md={6} key={index} className="mb-4">
                <Card className="h-100 text-center border-0 shadow-sm">
                  <Card.Body className="p-4">
                    {feature.icon}
                    <Card.Title className="h5">{feature.title}</Card.Title>
                    <Card.Text className="text-muted">
                      {feature.description}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="bg-light py-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h2 className="display-6 fw-bold mb-3">
                Ready to manage your crypto portfolio?
              </h2>
              <p className="lead text-muted mb-4">
                Join thousands of traders who trust our platform for their
                cryptocurrency investments.
              </p>
              {!user && (
                <Button
                  as={Link}
                  to="/register"
                  size="lg"
                  variant="primary"
                  className="px-5"
                >
                  Start Free Today
                </Button>
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;
