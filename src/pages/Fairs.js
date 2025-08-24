import React from "react";
import { Carousel } from "react-bootstrap";
import { Helmet } from "react-helmet";


import camel from "../assets/images/holi/camel.jpg";
import desart from "../assets/images/holi/desart.jpg";
import elephant from "../assets/images/holi/elephant.jpg";
import holi from "../assets/images/holi/holi.jpg";
import gangour from "../assets/images/holi/gangour.webp";

import "../pages/park.css";

const Fairs = () => {
  return (
    <>
    <Helmet>
  <title>Fairs and Festivals of Rajasthan | Travel Guide</title>
  <meta
    name="description"
    content="Explore the vibrant fairs and festivals of Rajasthan, from Camel Festival in Bikaner to Holi, Diwali, and Pushkar Mela. Learn about Rajasthan's rich culture and traditions."
  />
  <meta
    name="keywords"
    content="Rajasthan fairs, Camel Festival, Holi, Desert Festival, Pushkar Mela, Diwali, Elephant Festival, Gangaur, Indian culture, travel Rajasthan"
  />
  <link rel="canonical" href="https://www.yourwebsite.com/fairs" />

  {/* Open Graph for Facebook */}
  <meta property="og:title" content="Fairs and Festivals of Rajasthan" />
  <meta
    property="og:description"
    content="A complete guide to Rajasthan's iconic festivals including Camel Festival, Holi, Desert Festival, and more."
  />
  <meta
    property="og:image"
    content="https://www.yourwebsite.com/assets/images/holi/camel.jpg"
  />
  <meta property="og:url" content="https://www.yourwebsite.com/fairs" />
  <meta property="og:type" content="website" />

  {/* Twitter Card */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fairs and Festivals of Rajasthan" />
  <meta
    name="twitter:description"
    content="Discover the colorful and cultural heritage of Rajasthan through its famous festivals."
  />
  <meta
    name="twitter:image"
    content="https://www.yourwebsite.com/assets/images/holi/holi.jpg"
  />
</Helmet>

      <section className="slider">
        <Carousel variant="dark">
          <Carousel.Item>
            <img src={camel} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  CAMEL-<span id="sliderclr">FESTIVAL OF BIKANER</span>
                </h5>
                <p className="sub_text">
                  This three-day festival is one-of-a-kind in the world, held in
                  a small village in Bikaner called Ladera. <br /> The Bikaner
                  Camel 2024 is held from 13 to 15 January. The festival is an
                  annual affair in the city, <br /> attracting thousands of
                  tourists from all over India and overseas.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={desart} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  DESERT-<span id="sliderclr">FESTIVAL OF JAISALMER</span>
                </h5>
                <p className="sub_text">
                  The Jaisalmer Desert Festival is a vibrant, three-day
                  celebration of Rajasthani culture held in the Thar Desert
                  around February, <br /> featuring folk performances, camel
                  races, and cultural events, with the main festivities taking
                  place at the Sam Sand Dunes.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={elephant} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  ELEPHANT-<span id="sliderclr">FESTIVAL OF JAIPUR</span>
                </h5>
                <p className="sub_text">
                  The Elephant Festival, a vibrant cultural event held in
                  Jaipur, Rajasthan, India, showcases the region's rich heritage
                  and celebrates <br /> the special place of elephants in Indian
                  culture, often taking place around the time of Holi.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={holi} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  HOLI- <span id="sliderclr">FESTIVAL OF COLORS</span>
                </h5>
                <p className="sub_text">
                  Holi, also known as the "festival of colors," is a vibrant
                  Hindu spring festival celebrated in India and Nepal, marking
                  the arrival of <br /> spring and the triumph of good over
                  evil, with people playfully throwing colored powder and water
                  at each other.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              src={gangour}
              className="mandor d-block w-100"
              alt="First slide"
            />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  DIWALI-<span id="sliderclr">FESTIVAL OF LIGHTS</span>
                </h5>
                <p className="sub_text">
                  Diwali, also known as the "Festival of Lights," is a five-day
                  Hindu festival celebrated annually, signifying the victory of{" "}
                  <br /> good over evil, light over darkness, and knowledge over
                  ignorance. It's a time for celebrating family, friends, and
                  new beginnings, <br /> with traditions including lighting
                  lamps, decorating homes, and exchanging gifts.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </section>

      {/* fairs list */}

      <div className="fairlist">
        <div className="tophed">
          <h1>Fairs And Festivals</h1>
        </div>
        <table class="table" style={{ border: "2px solid black" }}>
          <thead>
            <tr style={{ border: "2px solid black" }}>
              <th scope="col">Months</th>
              <th scope="col">Festival</th>
              <th scope="col">Place</th>
              <th scope="col">About Fest</th>
            </tr>
          </thead>
          <tbody>
            <tr
              style={{ border: "2px solid black" }}
              className="table table-primary"
            >
              <td data-label="Months">JANUARY</td>
              <td data-label="Festival">CAMEL FESTIVAL</td>
              <td data-label="Place">BIKANER</td>
              <td data-label="About Fest">
                Camel fair to celebrate the role of the camel in Rajasthan.{" "}
                <br /> Parades, races, dances
              </td>
            </tr>
            <tr
              style={{ border: "2px solid black" }}
              className="table table-info"
            >
              <td data-label="Months">FEBRUARY</td>
              <td data-label="Festival">DESERT FESTIVAL</td>
              <td data-label="Place">JAISALMER</td>
              <td data-label="About Fest">
                Varied entertainment: snake charmers, puppeteers, acrobats,{" "}
                <br /> camel races, dances, songs...
              </td>
            </tr>
            <tr style={{ border: "2px solid black" }}>
              <td data-label="Months">March</td>
              <td data-label="Festival">
                HOLI, FESTIVAL OF COLORS, <br />
                ELEPHANT FESTIVAL
              </td>
              <td data-label="Place">
                ALL RAJASTHAN, <br /> JAIPUR
              </td>
              <td data-label="About Fest">
                Equinox celebration, the end of winter. An opportunity to
                sprinkle <br /> yourself with powders of all colors and taste
                culinary specialties. <br />
                Elephant processions, competitions, cultural shows, dances and
                puppets
              </td>
            </tr>
            <tr
              style={{ border: "2px solid black" }}
              className="table table-success"
            >
              <td data-label="Months">APRIL</td>
              <td data-label="Festival">
                GANGAUR,THAR FESTIVAL <br />
                MEWAR FESTIVAL
              </td>
              <td data-label="Place">
                EVERYWHERE BUT ESPECIALLY JAIPUR <br />
                BARMER <br />
                UDAIPUR
              </td>
              <td data-label="About Fest">
                Religious festival. Young women pray to the goddess to grant
                them <br /> a good husband and married women happiness in their
                homes. <br /> Parades, races, dances. <br />
                Livestock fair and gives rise to folk shows <br />
                Celebrating the arrival of spring
              </td>
            </tr>
            <tr
              style={{ border: "2px solid black" }}
              className="table table-danger"
            >
              <td data-label="Months">MAY</td>
              <td data-label="Festival"> SUMMER FESTIVAL</td>
              <td data-label="Place">MOUNT ABU</td>
              <td data-label="About Fest">
                Folk and classical music highlighting the tribal and cultural
                life of Rajasthan <br />{" "}
              </td>
            </tr>
            <tr style={{ border: "2px solid black" }}>
              <td data-label="Months">
                JULY
                <br />
                AUGUST
              </td>
              <td data-label="Festival">KAJLI TEEJ</td>
              <td data-label="Place">JAIPUR AND BUNDI</td>
              <td data-label="About Fest">Celebrating the arrival of the monsoon</td>
            </tr>
            <tr
              style={{ border: "2px solid black" }}
              className="table table-secondary"
            >
              <td data-label="Months">OCTOBER</td>
              <td data-label="Festival">MARWAR FESTIVAL</td>
              <td data-label="Place">JODHPUR</td>
              <td data-label="About Fest">
                Music and dance bringing the legends of yesteryear back to{" "}
                <br /> life
              </td>
            </tr>
            <tr
              style={{ border: "2px solid black" }}
              className="table table-primary"
            >
              <td data-label="Months">
                OCTOBER <br />
                NOVEMBER
              </td>
              <td data-label="Festival">
                DIWALI(HI NDUIST CELEBRATION) <br />
                BUNDI USTAV FESTIVAL <br />
                KASHAVRAI PATAN
              </td>
              <td data-label="Place">
                EVERYWHERE <br />
                BUNDI <br />
                BETWEEN BUNDI AND KOTA
              </td>
              <td data-label="About Fest">
                Festival of Light <br />
                Cultural festival, fireworks, processions <br />
                Religious festival. Celebrates the month of Kartika
              </td>
            </tr>
            <tr>
              <td data-label="Months">NOVEMBER</td>
              <td data-label="Festival">PUSHKAR MELA </td>
              <td data-label="Place">PUSHKAR</td>
              <td data-label="About Fest">Livestock fair: camels, maquigon cattle, pilgrims</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Fairs;
