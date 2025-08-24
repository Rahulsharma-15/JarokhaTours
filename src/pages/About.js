import React from "react";
import { Helmet } from "react-helmet";
import "../pages/about.css";
import image2 from "../assets/images/slider/mandor2.jpg";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us - Jarokhatours India</title>
        <meta name="description" content="Jarokhatours is a trusted India-based travel operator offering tailor-made tours in North India. Learn about our values, ethics, and commitment to personalized travel." />
        <meta name="keywords" content="India travel agency, North India tours, Jarokhatours, Rajasthan travel, custom tours India, ethical travel India" />
        <meta property="og:title" content="About Us - Jarokhatours India" />
        <meta property="og:description" content="Discover more about Jarokhatours, a tour operator in India with over 15 years of experience in custom tours across North India." />
        <meta property="og:image" content={image2} />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="aboutImage">
        <img src={image2} alt="Mandor Gardens in India - Jarokhatours destination" />
      </div>
      <div className="aboutPage">
        <div className="aboutText">
          <h1>About Us</h1>
          <p>
            Jarokhatours is a tour operator based in India and specializing in
            tailor-made tours in North India. The agency is composed of a small
            team with over 15 years of experience traveling across India.
            Jarokhatours has built a loyal clientele of enthusiasts who are
            always eager to repeat their experience in India.
          </p>
        </div>
        <div className="subheadings">
          <h2>Charter and ethics</h2>
          <div className="miniheading">
            <h3>1. Competitive rates on our trips :</h3>
            <p>
              {" "}
              No middleman between YOU and US. We work in the spirit of
              SOLIDARITY TRAVEL to guarantee the best prices. Jarokhatours
              provides its clients with its own infrastructure and local
              knowledge, thus reducing costs.
            </p>

            <h3>2. Operating in partnership mode :</h3>
            <p>
              {" "}
              Drivers play as important a role as managers and IT staff. Each is
              highly skilled in their field and complements the work of the
              other. Combining all these strengths gives the team extraordinary
              efficiency. Each client benefits fully from this approach. Our
              goal is to offer tailor-made , high-quality trips to India where
              the client is listened to.
            </p>

            <h3>3. We adapt to the client :</h3>
            <p>
              {" "}
              To ensure your stay in India is the one you dream of, nothing is
              set in stone, even on site. You can always modify your Rajasthan
              tours with your driver, depending on your fitness or cultural
              interests. Looking to extend your tour? No problem, your contact
              will refine your tour and offer you the best-suited solution
              without impacting your budget too much
            </p>

            <h3>4. No commission on airline ticket sales :</h3>
            <p>
              {" "}
              It's in your best interest to shop around and get the best price
              for your flight from the airlines. The earlier you book your trip,
              the better the prices.
            </p>

            <h3>5. Special care for each file :</h3>
            <p>
              {" "}
              We develop with you, the tour in India that you want to do. This
              preparation is meticulous so that each detail raised finds a
              solution. You then decided to choose us as a partner in this trip
              , we send you a registration form. To maintain this climate of
              trust, you are free to pay a deposit, or to pay the entirety of
              your stay upon your arrival in India{" "}
            </p>

            <h3>6. Pick-up :</h3>
            <p>
              {" "}
              You arrive at INDIRA GANDHI airport and from that moment, you are
              picked up by your driver. The quality of his work will be
              impeccable throughout your trip. When you return home, you can
              send us your impressions of India , of us, and which will be
              visible if you wish, in our Guestbook{" "}
            </p>

            <h3>7. Tested hotels and tours:</h3>
            <p>
              {" "}
              A selection of tested hotels and itinerary suggestions, at the
              best price and adapted to your budget.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
