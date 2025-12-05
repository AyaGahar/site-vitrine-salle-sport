import { Container, Row, Col, Image } from 'react-bootstrap';
import gym2 from "../assets/gym2.jpg";

import gym3 from "../assets/gym3.jpg";
import gym4 from "../assets/gym4.jpg";

export default function Gallery() {
  const images = [gym2, gym3, gym4];

  return (
    <Container id="gallery" className="py-5 text-center">
      <h2 className="mb-4 text-danger">Galerie</h2>
      <Row>
        {images.map((img, i) => (
          <Col key={i} md={3} className="mb-3">
            <Image src={img} rounded fluid />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
