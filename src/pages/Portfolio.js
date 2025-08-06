import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaPlus } from "react-icons/fa";

const Portfolio = () => {
  return (
    <Container className="py-4">
      <Row className="align-items-center mb-4">
        <Col>
          <h1>Portfolio</h1>
        </Col>
        <Col className="text-end">
          <Button variant="primary">
            <FaPlus className="me-2" />
            Add Holding
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>Your Holdings</Card.Title>
              <p className="text-muted">
                Portfolio management features will be implemented here.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Portfolio;
