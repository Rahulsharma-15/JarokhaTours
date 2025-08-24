import React from "react";
import "../Footer/footer.css";
import { NavLink } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function () {
  return (
    <>
     <Helmet>
        <title>Jarokha Tours | Travel Info & Social Links</title>
        <meta
          name="description"
          content="Explore Jarokha Tours footer section for essential travel links, pricing details, and social media handles. Start your Indian journey with practical travel info."
        />
        <meta
          name="keywords"
          content="Jarokha Tours, travel footer, practical info, holidays in India, transportation, Instagram, WhatsApp, NRS TECH"
        />
      </Helmet>
    
    <div className="main">
      <h1> Jarokha Tours</h1> <hr />
      <div className="allcat">
        <div className="local">
          <h2>Links-For you</h2>
          <br />
         <NavLink to="/practical"> Before Leaving India</NavLink>
          <br />
          <br />
         <NavLink to="/transportation">Transportation</NavLink>
          <br />
          <br />
         <NavLink to="/fairs"> Seasons And HoliDays</NavLink>
          <br />
          <br />
         <NavLink className="footer-link" to="/testimonials"> Testimonials</NavLink>
          <br />
          <br />
        </div>
        <div className="stay">
          <h2>Charges</h2>
          <br /> <br />
          1 Week in India - €410/Person <br />
          <br /> <br />
          2 Week in India - €945/Person<br />
          <br /> <br />
          3 Week in India -€1400/Person<br />
          <br /> <br />
          4 Week in India -€2272/Person<br />
          <br /> <br />
        </div>
        <div className="social">
          <h2>Follow</h2>
          <br />
          <NavLink className="whatsapp" to="">
            <i class="bi bi-whatsapp"></i>
          </NavLink>
          <br />
          <br />
          <NavLink className="insta" to="">
            <i class="bi bi-instagram"></i>
          </NavLink>{" "}
          <br />
          <br />
          <NavLink className="thread" to=" ">
            <i class="bi bi-threads"></i>
          </NavLink>
          <br />
          <br />
          <NavLink className="twitter" to="">
            <i class="bi bi-twitter-x"></i>
          </NavLink>
          <br />
          <br />
        </div>
      </div>
    <div className="developtext">
      <h6>Designed and Developed by <NavLink to="https://www.instagram.com/nrstech01/?hl=en"> NRS TECH</NavLink> |Copyright Jarokhatours.com ©2009-2026 All rights reserved.</h6>
    </div>
    </div>
    </>
  );
}
