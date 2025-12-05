import { Card, Col, Row, Container } from 'react-bootstrap';
import coach1 from "../assets/coach1.jpg";
import coach2 from "../assets/coach2.jpg";
import coach3 from "../assets/coach3.jpg";

export default function Coaches() {
  const coaches = [
    { name: "Adam", role: "Coach Musculation", img: coach1 },
    { name: "Maya", role: "Coach Fitness", img: coach2 },
    { name: "Yassine", role: "Coach Cardio", img: coach3 },
  ];

  return (
    <Container id="coaches" className="py-5 text-center">
      <h2 className="mb-4 text-danger">Nos Coachs</h2>
      <Row>
        {coaches.map((c, i) => (
          <Col key={i} md={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={c.img} />
              <Card.Body>
                <Card.Title>{c.name}</Card.Title>
                <Card.Text>{c.role}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
