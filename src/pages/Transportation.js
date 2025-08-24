import React from "react";
import "../pages/transportation.css";
import { Helmet } from "react-helmet";
import indigo from "../assets/images/car/indigo.jpg";
import logan from "../assets/images/car/logan.jpg";
import innova from "../assets/images/car/innova.webp";
import safari from "../assets/images/car/safari.webp";

export default function Transportation() {
  return (
    <>
     <Helmet>
        <title>Transportation Services | Rajasthan Car Rentals with Driver</title>
        <meta
          name="description"
          content="Explore our reliable transportation services across Rajasthan and beyond. Choose from comfortable, air-conditioned vehicles like Indigo, Logan, Innova, Safari, and more. Pricing includes unlimited km, fuel, insurance, and driver."
        />
        <meta
          name="keywords"
          content="Rajasthan car rental, India transportation, Tata Indigo, Logan car rental, Innova hire, Tata Safari car, air-conditioned car Rajasthan, private driver India"
        />
        <meta name="author" content="Jarokhatours" />
      </Helmet>
      <section className="transport">
        <h1>Transportation</h1>
        <p>Car price different for Rajasthan and outside Rajasthan.</p>
        <p>
          Depending on currency fluctuations or changes in the price of
          gasoline, the price may change.
        </p>
        <p>The type of vehicle may vary depending on the number of people.</p>
        <p>All our vehicles are equipped with air conditioning.</p>
        <p>
          Price per day and in euros, unlimited km, fuel + insurance + driver
          available 24/7.
        </p>

        <div className="twopeople">
          <div className="carimg1">
            <img src={indigo} alt="" />
            <img src={logan} alt="" />
          </div>
          <div className="cartext">
            <h2>CAR FOR 2 PEOPLE</h2>
            <h3>TATA INDIGO</h3>
            <p>Comfortable, air-conditioned car with a large trunk</p>
            <h3>LOGAN</h3>
            <p>Air-conditioned car with spacious and comfortable interior</p>
            <h3>AMBASSADOR</h3>
            <p>
              A spacious, air-conditioned car, it is iconic of India and
              suitable for the country's difficult roads.
            </p>
          </div>
        </div>
        <div className="threepeople">
          <div className="carimg2">
            <img src={innova} alt="" />
            <img src={safari} alt="" />
          </div>
          <div className="cartext2">
            <h2>CAR FOR 3 TO 5 PEOPLE</h2>
            <h3>CHEVROLET TAVERA</h3>
            <p>Air-conditioned car combining comfort and safety.</p>
            <h3>INNOVA</h3>
            <p>
              Resembling a minivan, a very comfortable and air-conditioned car,
              providing great safety.
            </p>
            <h3>TATA SAFARI</h3>
            <p>Large, spacious and comfortable car</p>
          </div>
        </div>
      </section>
    </>
  );
}
