import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Planning() {
  const schedule = [
    {
      day: "Lundi",
      classes: [
        { time: "08h00 - 09h00", title: "Yoga", coach: "Coach Sarah" },
        { time: "10h00 - 11h00", title: "Cardio", coach: "Coach Ahmed" },
        { time: "18h00 - 19h00", title: "Musculation", coach: "Coach Karim" },
      ],
    },
    {
      day: "Mardi",
      classes: [
        { time: "09h00 - 10h00", title: "Zumba", coach: "Coach Amina" },
        { time: "17h00 - 18h00", title: "CrossFit", coach: "Coach Anis" },
      ],
    },
    {
      day: "Mercredi",
      classes: [
        { time: "08h00 - 09h00", title: "Stretching", coach: "Coach Mona" },
        { time: "19h00 - 20h00", title: "Musculation Avancée", coach: "Coach Karim" },
      ],
    },
    {
      day: "Jeudi",
      classes: [
        { time: "10h00 - 11h00", title: "Pilates", coach: "Coach Sarah" },
        { time: "18h00 - 19h00", title: "Cardio HIIT", coach: "Coach Ahmed" },
      ],
    },
    {
      day: "Vendredi",
      classes: [
        { time: "08h00 - 09h00", title: "Yoga", coach: "Coach Sarah" },
        { time: "17h00 - 18h00", title: "Boxe", coach: "Coach Anis" },
      ],
    },
  ];

  return (
    <Container id="planning" className="py-5">
      <h2 className="text-center mb-4 text-danger">Planning des Cours</h2>

      {schedule.map((day, i) => (
        <div key={i} className="mb-5">
          <h4 className="text-primary mb-3">{day.day}</h4>

          <Row>
            {day.classes.map((cls, j) => (
              <Col md={4} key={j} className="mb-4">
                <Card className="shadow-sm">
                  <Card.Body>
                    <Card.Title className="text-danger">{cls.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{cls.time}</Card.Subtitle>
                    <p><strong>Coach :</strong> {cls.coach}</p>

                    <Button
                      variant="danger"
                      size="sm"
                      href="#contact"
                    >
                      Réserver
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      ))}
    </Container>
  );
}
