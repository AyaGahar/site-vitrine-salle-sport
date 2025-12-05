import { Container, Row, Col, Card } from "react-bootstrap";
import { Dumbbell, Users, HeartPulse, Timer } from "lucide-react"; // Icônes modernes

export default function Services() {
  const services = [
    {
      title: "Musculation & Fitness",
      description: "Accès à un espace complet avec machines modernes et charges libres.",
      icon: <Dumbbell size={40} className="text-danger" />
    },
    {
      title: "Cours Collectifs",
      description: "Zumba, Yoga, CrossFit, Step… avec des coachs professionnels.",
      icon: <Users size={40} className="text-danger" />
    },
    {
      title: "Programme Nutrition",
      description: "Plans alimentaires personnalisés pour atteindre vos objectifs.",
      icon: <HeartPulse size={40} className="text-danger" />
    },
    {
      title: "Coaching Privé",
      description: "Séance 1-to-1 avec un coach dédié pour un suivi performant.",
      icon: <Timer size={40} className="text-danger" />
    }
  ];

  return (
    <Container id="services" className="py-5">
      <h2 className="text-center mb-4 text-danger fw-bold">Nos Services</h2>

      <Row className="g-4">
        {services.map((s, i) => (
          <Col key={i} md={3} sm={6}>
            <Card className="text-center p-3 shadow-sm"
              style={{ borderRadius: "15px", transition: "0.3s" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <div className="mb-3">{s.icon}</div>
              <h5 className="fw-bold">{s.title}</h5>
              <p className="text-muted">{s.description}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
