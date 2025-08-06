import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container>
        <Row>
          <Col md={6}>
            <h5>CryptoPortfolio</h5>
            <p className="text-muted">
              Unified platform for cryptocurrency portfolio analytics and trading.
            </p>
          </Col>
          <Col md={3}>
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-muted text-decoration-none">Home</a></li>
              <li><a href="/dashboard" className="text-muted text-decoration-none">Dashboard</a></li>
              <li><a href="/portfolio" className="text-muted text-decoration-none">Portfolio</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h6>Connect</h6>
            <div className="d-flex gap-3">
              <a href="https://github.com" className="text-light" target="_blank" rel="noopener noreferrer">
                <FaGithub size={20} />
              </a>
              <a href="https://linkedin.com" className="text-light" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={20} />
              </a>
              <a href="https://twitter.com" className="text-light" target="_blank" rel="noopener noreferrer">
                <FaTwitter size={20} />
              </a>
            </div>
          </Col>
        </Row>
        <hr className="my-3" />
        <Row>
          <Col className="text-center">
            <p className="mb-0 text-muted">
              &copy; {currentYear} CryptoPortfolio. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
