import { NavLink } from 'react-router-dom'
import { Badge , Navbar , Container , Nav} from 'react-bootstrap'
import { HeaderBasket } from '../../ecommerce/HeaderBasket/HeaderBasket'



import styles from "./styles.module.css"
const {headerContainer , headerLogo} = styles
export const Header = () => {
  return (
    <header>
        <div className={headerContainer}>
            <h1 className={headerLogo}><span>our <Badge bg="info">Ecom</Badge></span></h1>
            {/* basket */}
            <HeaderBasket/>
        </div>
        {/* link */}
        <div className="links">
            <Navbar expand="lg" bg="dark" data-bs-theme="dark">
                <Container>
                     <Navbar.Toggle aria-controls="basic-navbar-nav" />
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="me-auto">
                                <Nav.Link as={NavLink} to="/">Home</Nav.Link>
                                <Nav.Link as={NavLink} to="/categories">Categories</Nav.Link>
                                <Nav.Link as={NavLink} to="/about-us">About Us</Nav.Link>
                            </Nav>
                            <Nav className="ms-auto">
                                <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                                <Nav.Link as={NavLink} to="/register">Register</Nav.Link>
                            </Nav>
                        </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    </header>
  )
}
