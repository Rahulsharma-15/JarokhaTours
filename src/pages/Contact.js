import React, { useState } from 'react';
import "../pages/contact.css";
import { Helmet } from 'react-helmet';

export default function Contact() {
    const [successMessage, setSuccessMessage] = useState("");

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
          setSuccessMessage("Your message has been sent successfully! ✅");
          event.target.reset(); // Clear the form after success
        } else {
          setSuccessMessage("Something went wrong. Please try again ❌");
        }
      };
    
  return (
   <>
    <Helmet>
        <title>Contact Jarokhatours - Plan Your Trip to India</title>
        <meta name="description" content="Get in touch with Jarokhatours to plan your personalized tour of India. We're here to answer your questions and help you create your dream itinerary." />
        <meta name="keywords" content="contact Jarokhatours, India tour contact, Rajasthan travel help, India itinerary assistance, tailor-made India trips" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Contact Jarokhatours - Tailor-Made Trips to India" />
        <meta property="og:description" content="Reach out to Jarokhatours for custom travel planning in India. Speak with experts who know India inside out." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-website.com/contact" />
        <meta property="og:image" content="https://your-website.com/assets/india-tour-banner.jpg" />
      </Helmet>
   <section className='contact'>
    <form onSubmit={onSubmit}>
        <h2>Contact Us</h2>
        <div className="input-box">
            <label>Full Name</label>
            <input type="text" className="field" placeholder='Enter your name' name='name' required/>
        </div>
        <div className="input-box">
            <label>Email Address</label>
            <input type="email" className="field" placeholder='Enter your email' name='email' required/>
        </div>
        <div className="input-box">
            <label>Your Message </label>
           <textarea name="message" className="field mess" placeholder='Enter your message' required></textarea>
        </div>
        <button type='submit'>Send Message</button>

        {successMessage && <p className="success-message">{successMessage}</p>}
    </form>
   </section>

   <style>
      {`
        .success-message {
          margin-top: 10px;
          color: white;
          font-weight: bold;
        }
      `}
   </style>
   <div className="basic-text">
    <p>Jarokhatours is a tour operator based in India and specializing in tailor-made tours in North India. The agency is composed of a small team with over 15 years of experience traveling across India. Jarokhatours has built a loyal clientele of enthusiasts who are always eager to repeat their experience in India.</p>
    <h1>Charter and ethics</h1>
    <h3>1. Competitive rates on our trips</h3>
    <p>No middleman between YOU and US. We work in the spirit of SOLIDARITY TRAVEL to guarantee the best prices. Jarokhatours provides its clients with its own infrastructure and local knowledge, thus reducing costs.</p>
    <h3>2. Operating in partnership mode</h3>
    <p>Drivers play as important a role as managers and IT staff. Each is highly skilled in their field and complements the work of the other. Combining all these strengths gives the team extraordinary efficiency. Each client benefits fully from this approach. Our goal is to offer tailor-made , high-quality trips to India where the client is listened to.</p>
    <h3>3. We adapt to the client</h3>
    <p>To ensure your stay in India is the one you dream of, nothing is set in stone, even on site. You can always modify your Rajasthan tours with your driver, depending on your fitness or cultural interests. Looking to extend your tour? No problem, your contact will refine your tour and offer you the best-suited solution without impacting your budget too much.</p>
    <h3>4. No commission on airline ticket sales</h3>
    <p>It's in your best interest to shop around and get the best price for your flight from the airlines. The earlier you book your trip, the better the prices.</p>
    <h3>5. Pick-up</h3>
    <p>You arrive at INDIRA GANDHI airport and from that moment, you are picked up by your driver. The quality of his work will be impeccable throughout your trip. When you return home, you can send us your impressions of India , of us, and which will be visible if you wish, in our Guestbook .</p>
    <h3>6. Tested hotels and tours</h3>
    <p>A selection of tested hotels and itinerary suggestions, at the best price and adapted to your budget.</p>
   </div>
   </>
  )
}
