import { Card, Col, Row, Container, Button } from 'react-bootstrap';

export default function Pricing({ onSelectPlan }) {
  const plans = [
    { name: "Basic", price: "49 DT", features: ["Accès illimité", "Coaching basique"] },
    { name: "Pro", price: "79 DT", features: ["Accès illimité", "Coaching complet", "Cours collectifs"] },
    { name: "VIP", price: "100 DT", features: ["Tout inclus", "Coach privé", "Programme nutrition"] },
  ];

  return (
    <Container id="pricing" className="py-5 text-center">
      <h2 className="mb-4 text-danger">Tarifs</h2>
      <Row>
        {plans.map((p, i) => (
          <Col key={i} md={4} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>{p.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-danger">{p.price}</Card.Subtitle>
                <ul>
                  {p.features.map((f, j) => <li key={j}>{f}</li>)}
                </ul>
                <Button
                  variant="danger"
                  className="mt-3"
                  onClick={() => {
                    onSelectPlan(p.name);        // Met à jour le plan choisi
                    window.location.href = "#contact"; // Scroll vers le formulaire
                  }}
                >
                  Choisir
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
