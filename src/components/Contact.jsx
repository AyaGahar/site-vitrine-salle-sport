import { Container, Form, Button } from 'react-bootstrap';
import emailjs from '@emailjs/browser';
import { useRef, useState, useEffect } from 'react';

export default function Contact({ selectedPlan }) {
  const form = useRef();
  const [plan, setPlan] = useState("");

  // Met à jour le plan automatiquement quand l'utilisateur choisit un plan
  useEffect(() => {
    if (selectedPlan) {
      setPlan(selectedPlan);
    }
  }, [selectedPlan]);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_wKgusek',
      'template_nvr70tp',
      form.current,
      'PBn_TZJW_ynnNWkn0'
    )
    .then(() => alert('Message envoyé !'))
    .catch(() => alert('Erreur lors de l’envoi'));

    e.target.reset();
  };

  return (
    <Container id="contact" className="py-5 text-center">
      <h2 className="mb-4 text-danger">Contact / Réservation</h2>
      <Form ref={form} onSubmit={sendEmail} className="mx-auto" style={{ maxWidth: '500px' }}>
        <Form.Group className="mb-3">
          <Form.Control type="text" name="user_name" placeholder="Nom" required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Control type="email" name="user_email" placeholder="Email" required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Control type="text" name="plan" placeholder="Plan choisi" value={plan} readOnly />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Control as="textarea" name="message" placeholder="Message" rows={3} required />
        </Form.Group>
        <Button type="submit" variant="danger">Envoyer</Button>
      </Form>
    </Container>
  );
}
