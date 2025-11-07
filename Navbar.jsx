import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Navbar as BSNavbar, Nav, Container, Button, Dropdown } from 'react-bootstrap';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <BSNavbar className="modern-navbar" expand="lg" sticky="top">
      <Container fluid>
        <BSNavbar.Brand as={Link} to="/" className="brand-logo">
          <span className="brand-icon">🎬</span>
          <span className="brand-text">CineCritic</span>
        </BSNavbar.Brand>

        <BSNavbar.Toggle aria-controls="modern-navbar-nav" className="navbar-toggler-custom" />

        <BSNavbar.Collapse id="modern-navbar-nav">
          <Nav className="navbar-nav-main">
            <Nav.Link as={Link} to="/" className="nav-link-modern">
              <span className="nav-icon">🏠</span>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/all-reviews" className="nav-link-modern">
              <span className="nav-icon">📝</span>
              Reviews
            </Nav.Link>
            {currentUser && (
              <Nav.Link as={Link} to="/add-review" className="nav-link-modern">
                <span className="nav-icon">✍️</span>
                Write Review
              </Nav.Link>
            )}
          </Nav>

          <Nav className="navbar-nav-auth ms-auto">
            {currentUser ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="link" className="user-dropdown-toggle">
                  <div className="user-avatar">
                    <span className="avatar-icon">👤</span>
                  </div>
                  <span className="user-name">
                    {currentUser.displayName || currentUser.email?.split('@')[0]}
                  </span>
                </Dropdown.Toggle>

                <Dropdown.Menu className="user-dropdown-menu">
                  <Dropdown.Item disabled className="user-info">
                    <small>{currentUser.email}</small>
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="logout-item">
                    <span className="logout-icon">🚪</span>
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <div className="auth-buttons">
                <Button
                  as={Link}
                  to="/login"
                  variant="outline-light"
                  className="auth-btn login-btn"
                >
                  Sign In
                </Button>
                <Button
                  as={Link}
                  to="/signup"
                  variant="primary"
                  className="auth-btn signup-btn"
                >
                  Join Now
                </Button>
              </div>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
