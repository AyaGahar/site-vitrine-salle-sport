import { Button, Container } from 'react-bootstrap';
import gym1 from "../assets/gym1.jpg";

export default function Hero() {
  return (
    <div
      style={{
        backgroundImage: `url(${gym1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container className="text-center text-white">
        <h1 className="display-3 fw-bold">Transforme ton corps</h1>
        <p className="lead">Rejoins la meilleure salle de sport de la ville</p>
        <p
  className="text-center text-danger fw-bold fs-2"
  style={{ cursor: "pointer", transition: "0.3s" }}
  onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
>
  Réserver une séance
</p>

      </Container>
    </div>
  );
}
