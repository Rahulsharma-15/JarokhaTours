import React, { useState } from "react";
import { Helmet } from "react-helmet";
import "../pages/booking.css";

export default function Booking() {
  const [successMsg, setSuccessMsg] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "0a8a250d-7189-41dd-89ba-dc62b647418f");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      setSuccessMsg("🎉 Your booking was successful! We will contact you soon ");
      event.target.reset(); // Clear form
    } else {
      setSuccessMsg("❌ There was a problem. Please try again.");
    }
  };

  return (
    <>
      <Helmet>
        <title>Book Your Trip - Jarokhatours India</title>
        <meta name="description" content="Easily book custom tours to India with Jarokhatours. Choose your budget, travel dates, and number of guests with our seamless online booking form." />
        <meta name="keywords" content="book India tour, travel booking form, tailor-made India tours, Jarokhatours booking, Rajasthan trip planner, India vacation booking" />
        <meta property="og:title" content="Book Your Tour - Jarokhatours" />
        <meta property="og:description" content="Plan and book your dream trip to India with Jarokhatours. Fill out the form and let our team craft the perfect journey for you." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <section className="booking">
        <form onSubmit={onSubmit}>
          <h2>Book Now</h2>

          <div className="basic-info">
            <div className="name">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" name="name" required />
            </div>
            <div className="email">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" name="email" required />
            </div>
          </div>

          <div className="contsct-info">
            <div className="contact-no">
              <label>Phone</label>
              <input type="number" placeholder="Enter your contact no." name="contact" required />
            </div>
            <div className="city">
              <label>City/Country</label>
              <input type="text" placeholder="Enter your city/country" name="country" required />
            </div>
          </div>

          <div className="person-info">
            <div className="budget-field">
              <label>Budget/Person in €</label>
              <select name="Budget/Person in €">
                <option value="€600">€600</option>
                <option value="€750">€750</option>
                <option value="€1000">€1000</option>
                <option value="€2000">€2000</option>
                <option value="€3000">€3000</option>
                <option value="more than €3000">more than €3000</option>
              </select>
            </div>
            <div className="booking-field">
              <label>Number of adults</label>
              <select name="adults">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="more than 5">more than 5</option>
              </select>
            </div>
          </div>

          <div className="room-info">
            <div className="booking-field">
              <label>Number of children</label>
              <select name="children">
                <option value="0">0</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="more than 4">more than 4</option>
              </select>
            </div>
            <div className="booking-field">
              <label>Number of Rooms</label>
              <select name="rooms">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="more than 5">more than 5</option>
              </select>
            </div>
          </div>

          <div className="date-info">
            <div className="check-in">
              <label>Check In</label>
              <input type="date" name="Check In" required />
            </div>
            <div className="check-out">
              <label>Check Out</label>
              <input type="date" name="Check Out" required />
            </div>
          </div>

          <button type="submit" className="bookbtn">
            Book Now
          </button>
          {successMsg && <p className="success-message">{successMsg}</p>}
        </form>
      </section>
    </>
  );
}
