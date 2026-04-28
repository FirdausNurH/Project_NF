import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="bg-dark text-white py-5" style={{ background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://picsum.photos/id/1015/1920/1080")', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={8}>
              <h1 className="display-3 fw-bold">AetherMech Studio</h1>
              <p className="lead fs-3">Menciptakan masa depan melalui inovasi teknik mesin</p>
              <p className="mb-4">Energi terbarukan • Desain mesin canggih • Manufaktur pintar</p>
              <div>
                <Button as={Link} to="/team" variant="light" size="lg" className="me-3">Lihat Tim Kami</Button>
                <Button as={Link} to="/contact" variant="outline-light" size="lg">Hubungi Kami</Button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* SERVICES */}
      <Container className="py-5">
        <h2 className="text-center mb-5 display-5 fw-bold">Layanan Kami</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow border-0">
              <Card.Body>
                <h5>🌱 Energi Terbarukan</h5>
                <p>Desain turbin angin, solar tracker, dan sistem energi hijau.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow border-0">
              <Card.Body>
                <h5>🤖 Robotika &amp; Otomasi</h5>
                <p>Sistem robot industri dan otomasi manufaktur.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow border-0">
              <Card.Body>
                <h5>🔧 Desain &amp; Simulasi</h5>
                <p>CFD, FEA, dan 3D modeling dengan software profesional.</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* CALL TO ACTION */}
      <div className="bg-teal text-white text-center py-5">
        <Container>
          <h3 className="mb-3">Siap mewujudkan ide teknik mesin Anda?</h3>
          <Button as={Link} to="/contact" variant="light" size="lg">Mulai Proyek Sekarang</Button>
        </Container>
      </div>
    </>
  );
};

export default Home;