import { Navbar, Nav, Container } from 'react-bootstrap';

export default function NavBarComp() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand href="#">🔥 Gym Pro</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#coaches">Coachs</Nav.Link>
            <Nav.Link href="#pricing">Tarifs</Nav.Link>
            <Nav.Link href="#gallery">Galerie</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
            <Nav.Link href="#planning">Planing</Nav.Link>
            <Nav.Link href="#services">Services</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  ); 
}
