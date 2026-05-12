import { Col, Container, Row } from "react-bootstrap";

const MyNavBar = function () {
  return (
    <Container>
      <Row>
        <Col>
          <h1 className="m-0 fw-bold text-white">
            SPACEFLIGHT <span className="text-primary">NEWS</span>
          </h1>
        </Col>
      </Row>
    </Container>
  );
};

export default MyNavBar;
