import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('✅ Pesan terkirim! (Demo - di production akan terhubung ke backend)');
    console.log('Form data:', formData);
  };

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5 display-5 fw-bold">Hubungi Kami</h2>
      <Row>
        <Col md={7}>
          <Card className="shadow border-0">
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Nama Lengkap</Form.Label>
                  <Form.Control type="text" placeholder="Masukkan nama" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="nama@email.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Pesan / Permintaan</Form.Label>
                  <Form.Control as="textarea" rows={5} placeholder="Ceritakan proyek Anda..." value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required />
                </Form.Group>
                <Button variant="dark" type="submit" className="w-100 py-3">Kirim Pesan</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={5} className="mt-4 mt-md-0">
          <Card className="shadow border-0 h-100">
            <Card.Body>
              <h5>📍 Alamat</h5>
              <p>Surabaya, Jawa Timur<br />Jl. Sistem Informasi No. 1</p>
              <h5>📧 Email</h5>
              <p>firdausnrhdytllh@gamil.com</p>
              <h5>📱 Telepon</h5>
              <p>+62 812-3456-7890</p>
              <hr />
              <p className="text-muted small">Kami siap membantu proyek teknik mesin Anda kapan saja.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;