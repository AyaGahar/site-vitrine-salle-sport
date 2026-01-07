import { Container, Button } from 'react-bootstrap';
import emailjs from '@emailjs/browser';
import { useRef, useState, useEffect } from 'react';

export default function Contact({ selectedPlan }) {
  const form = useRef();
  const [plan, setPlan] = useState("");

  useEffect(() => {
    if (selectedPlan) setPlan(selectedPlan);
  }, [selectedPlan]);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_wkgusek',
      'template_nvr70tp',
      form.current,
      'PSx0O-7nIK09urw1p'
    )
    .then((result) => {
      console.log('EmailJS Success:', result.text);
      alert('Message envoyé avec succès !');
      form.current.reset();
    })
    .catch((error) => {
      console.error('EmailJS Error:', error.text);
      alert('Erreur lors de l’envoi : ' + error.text);
    });
  };

  return (
    <Container id="contact" className="py-5 text-center">
      <h2 className="mb-4 text-danger">Contact / Réservation</h2>

      <form ref={form} onSubmit={sendEmail} className="mx-auto" style={{ maxWidth: '500px' }}>
        <div className="mb-3">
          <input
            type="text"
            name="user_name"
            placeholder="Nom"
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control"
            required
          />
        </div>

        {/* Affichage du plan choisi */}
        <div className="mb-3">
          <input
          name='plan'
            type="text"
            placeholder="Plan choisi"
            className="form-control"
            value={plan}
            readOnly
          />
        </div>

        {/* Champ caché pour EmailJS */}
        <input type="hidden" name="plan" value={plan} />

        <div className="mb-3">
          <textarea
            name="message"
            placeholder="Message"
            className="form-control"
            rows={3}
            required
          ></textarea>
        </div>

        <Button type="submit" variant="danger">
          Envoyer
        </Button>
      </form>
    </Container>
  );
}
