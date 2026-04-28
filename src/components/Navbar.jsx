import { Navbar, Nav, Container } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import './Navbar.css'   // ← Kita buat file CSS khusus

const Navigation = () => {
  return (
    <Navbar 
      bg="dark" 
      variant="dark" 
      expand="lg" 
      sticky="top" 
      className="shadow-lg navbar-custom"
    >
      <Container>
        <Navbar.Brand href="/" className="fw-bold fs-3 d-flex align-items-center gap-2">
          ⚙️ <span>AetherMech</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto gap-1">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `nav-link px-4 py-2 rounded-3 ${isActive ? 'active' : ''}`
              }
            >
              Home
            </NavLink>
            
            <NavLink 
              to="/team" 
              className={({ isActive }) => 
                `nav-link px-4 py-2 rounded-3 ${isActive ? 'active' : ''}`
              }
            >
              Team
            </NavLink>
            
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                `nav-link px-4 py-2 rounded-3 ${isActive ? 'active' : ''}`
              }
            >
              Contact
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigation