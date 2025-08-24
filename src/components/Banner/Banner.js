import React from "react";
import { Carousel } from "react-bootstrap";
import { Helmet } from "react-helmet";

import mandor from "../../assets/images/slider/mandor.jpg";
import mandor2 from "../../assets/images/slider/mandor2.jpg";
import jalmahal from "../../assets/images/slider/jalmahal.jpg";
import temple from "../../assets/images/slider/temple.jpg";
import ujjain from "../../assets/images/slider/ujjain.jpg";
import udaipurfort from "../../assets/images/slider/udaipurfort.jpg";
import jamamasjid from "../../assets/images/slider/jamamasjid.jpg";
import tajmahal from "../../assets/images/slider/tajmahal.jpg";

import "../Banner/banner.css";

const slides = [
  {
    image: mandor2,
    alt: "Mandore Gardens, Jodhpur",
    title: "JOURNEY TO ",
    span: "EXPLORE WORLD",
    text: "Travel isn’t always about the destination — it’s about the memories you create, the people you meet, and the stories you collect along the way. Keep exploring. Keep dreaming. The world is waiting for you."
  },
  {
    image: jalmahal,
    alt: "Jal Mahal, Jaipur",
    title: "FIND YOUR PEACE ",
    span: "WITH US",
    text: "Journeys aren't just measured in miles, but in the hearts we touch and the horizons we chase. Let your heart be your compass, your soul your map, and your journey a beautiful story."
  },
  {
    image: temple,
    alt: "Spiritual Temple in India",
    title: "WORLD IS ",
    span: "WAITING FOR YOU",
    text: "The world is a book, and those who do not travel read only one page. Collect moments, not things. Travel is the only treasure that multiplies when shared."
  },
  {
    image: ujjain,
    alt: "Mahakaleshwar Temple, Ujjain",
    title: "JOURNEY TO ",
    span: "EXPLORE WORLD",
    text: "Travel isn’t an escape — it’s a return to yourself. Every journey leaves footprints on the soul."
  },
  {
    image: mandor,
    alt: "Historic Architecture at Mandore",
    title: "SATISFY SOUL, ",
    span: "NOT YOUR SCHEDULE",
    text: "Travel opens your heart, broadens your mind, and fills your life with stories to tell. In every city, a story; in every horizon, a new beginning."
  },
  {
    image: tajmahal,
    alt: "Taj Mahal, Agra",
    title: "EVERY MILE ",
    span: "TELLS A MEMORY",
    text: "Explore like a child, wander like a poet, and travel like your soul depends on it. Travel not to find yourself, but to remember who you’ve always been."
  },
  {
    image: jamamasjid,
    alt: "Jama Masjid, Delhi",
    title: "TRAVEL FAR, ",
    span: "FEEL DEEPER",
    text: "Let your dreams be bigger than your fears and your adventures louder than your excuses."
  },
  {
    image: udaipurfort,
    alt: "Famous Fort in Udaipur",
    title: "LOST IN THE ",
    span: "RIGHT DIRECTION",
    text: "A traveller carries no destination — only curiosity and an open heart. Every road, every sunrise, every stranger is part of the masterpiece unfolding beneath their feet."
  }
];

const Banner = () => {
  return (
    <>
      <Helmet>
        <title>Inspiring Travel Destinations | Rajasthan Tour Carousel</title>
        <meta
          name="description"
          content="Discover the beauty of Rajasthan and beyond through our inspiring travel slider. Explore forts, palaces, spiritual places, and create memories with every mile."
        />
        <meta
          name="keywords"
          content="Rajasthan travel, India tourism, travel inspiration, forts, palaces, temples, sliders, heritage tours"
        />
      </Helmet>

      <section className="slider" aria-label="Scenic Travel Destinations Carousel">
        <Carousel fade indicators={false} interval={5000} pause="hover">
          {slides.map((slide, index) => (
            <Carousel.Item key={index}>
              <img
                src={slide.image}
                className="d-block w-100"
                alt={slide.alt}
              />
              <Carousel.Caption>
                <div className="slider_des">
                  <h5 className="heading">
                    {slide.title}<span>{slide.span}</span>
                  </h5>
                  <p className="sub_text">{slide.text}</p>
                </div>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>
    </>
  );
};

export default Banner;
