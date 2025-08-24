import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import {
  Container,
  Row,
  Navbar,
  Offcanvas,
  Nav,
  NavDropdown,
} from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "../Header/header.css";

const Header = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  useEffect(()=>{
    window.addEventListener("scroll", isSticky);
    return ()=>{
      window.removeEventListener("scroll", isSticky)
    }
  })

  // sticky Header 
  const isSticky=(e)=>{
    const header = document.querySelector('.header-section');
    const scrollTop = window.scrollY;
    scrollTop >= 120 ? header.classList.add('is-sticky') :
    header.classList.remove('is-sticky')
  }


 

  return (
    <>
     <Helmet>
        <title>Jarokha Tours | Travel, Festivals & Practical Info</title>
        <meta
          name="description"
          content="Explore Jarokha Tours: your gateway to India's culture, travel services, practical information, and unforgettable experiences. Book your journey now!"
        />
        <meta
          name="keywords"
          content="Jarokha Tours, Indian travel, fairs, car service, guide, food, festivals, tourism India"
        />
      </Helmet>
   
    <header className="header-section">
      <Container>
       
          <Navbar expand="lg" className="p-0">
            {/* Logo Section  */}
            <Navbar.Brand>
              <NavLink to="/"> Jarokha Tours</NavLink>
            </Navbar.Brand>
            {/* End Logo Section  */}

            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-lg`}
              aria-labelledby={`offcanvasNavbarLabel-expand-lg`}
              placement="start"
              show={open}
            >
              {/*mobile Logo Section  */}
              <Offcanvas.Header>
                <h1 className="logo">Jarokha Tours</h1>
                <span className="navbar-toggler ms-auto"  onClick={toggleMenu}>
                  <i className="bi bi-x-lg"></i>
                </span>
              </Offcanvas.Header>
              {/*end mobile Logo Section  */}

              <Offcanvas.Body >
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  <NavLink className="nav-link" to="/" >
                    Home
                  </NavLink>
                  <NavLink className="nav-link" to="/about" >
                    ABOUT US
                  </NavLink>
                  <NavLink className="nav-link" to="/fairs" >
                   FAIRS AND FESTIVALS
                  </NavLink>

                  <NavDropdown
                    title="SERVICES"
                    id={`offcanvasNavbarDropdown-expand-lg`}
                  >
                   
                      
                    <h1 className="nav-link text-dark"  >
                  Car Service
                  </h1>
                  <h1 className="nav-link text-dark"  >
                   Guide Service 
                  </h1>
                  <h1 className="nav-link text-dark"  >
                  Pickup and Drop
                  </h1>
                  <h1 className="nav-link text-dark"  >
                 Food Service
                  </h1>
                  <h1 className="nav-link text-dark"  >
                 Room service
                  </h1>
                  
                   
                  </NavDropdown>
                  <NavLink className="nav-link" to="/park" >
                   PARK AND RESERVES
                  </NavLink>
                  <NavLink className="nav-link" to="/practical" >
                 PRACTICAL INFO.
                  </NavLink>
                  <NavLink className="nav-link" to="/contact" >
                    CONTACT
                  </NavLink>
                </Nav>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
            <div className="ms-md-4 ms-2">
              <NavLink className="primaryBtn d-none d-sm-inline-block">
               <NavLink className="nav-link" to="/booking"> Book Now</NavLink>
              </NavLink>
              <li className="d-inline-block d-lg-none ms-3 toggle_btn">
                <i className={open ? "bi bi-x-lg" : "bi bi-list"}  onClick={toggleMenu}></i>
              </li> 
            </div>
          </Navbar>
    
      </Container>
    </header>
     </>
  );
};

export default Header;
