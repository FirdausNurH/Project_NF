import { Container, Row, Col, Card } from 'react-bootstrap';

const Team = () => {
  const team = [
    { name: "Nadia Putri, M.T.", role: "Founder & Lead Mechanical Engineer", desc: "Spesialis desain sistem energi terbarukan dan termodinamika.", img: "https://picsum.photos/id/64/300/300" },
    { name: "M. Rifqi Razzan Pratama", role: "CFD & Fluid Dynamics Specialist", desc: "Ahli simulasi aliran fluida menggunakan ANSYS & OpenFOAM.", img: "https://picsum.photos/id/1005/300/300" },
    { name: "Andika Kamaluddin", role: "Design & Manufacturing Engineer", desc: "Berpengalaman di CAD/CAM dan proses CNC.", img: "https://picsum.photos/id/201/300/300" },
    { name: "Firdaus Nur H", role: "Materials & Structural Engineer", desc: "Fokus pada kekuatan material dan analisis struktur.", img: "https://picsum.photos/id/1009/300/300" }
  ];

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5 display-5 fw-bold">Tim Ahli Kami</h2>
      <Row>
        {team.map((member, i) => (
          <Col md={6} lg={3} key={i} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Img variant="top" src={member.img} style={{ height: '280px', objectFit: 'cover' }} />
              <Card.Body className="text-center">
                <Card.Title>{member.name}</Card.Title>
                <Card.Subtitle className="text-teal mb-3">{member.role}</Card.Subtitle>
                <Card.Text>{member.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Team;