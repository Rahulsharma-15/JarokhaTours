import React from 'react'
import Banner from '../components/Banner/Banner'
import AdvanceSearch from '../components/advanceSearch/AdvanceSearch'
import Features from '../components/Features/Features'
import { Container, Row, Col, Card  } from "react-bootstrap";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import './home.css'

import delhi2 from "../assets/images/tour/delhi2.jpg"
import agra from "../assets/images/tour/agra.jpg"
import jaipur from "../assets/images/tour/jaipur.jpg"
import pushkar from "../assets/images/tour/pushkar.jpg"
import udaipur from "../assets/images/tour/udaipur.jpg"
import jaisalmer from "../assets/images/tour/jaisalmer.jpg"
import bikaner from "../assets/images/tour/bikaner.jpg"
import mountabu from "../assets/images/tour/mountabu.jpg"
import ranakpur from "../assets/images/tour/ranakpur.jpg"
import nepal from "../assets/images/tour/nepal.jpg"
import orchha from "../assets/images/tour/orchha.jpg"
import khajuraho from "../assets/images/tour/khajuraho.jpg"
import varansi from "../assets/images/tour/varansi.jpg"
import amberfort from "../assets/images/tour/amberfort.jpg"
import thar from "../assets/images/tour/thar.jpg"
import kathmandu from "../assets/images/tour/kathmandu.jpg"
import ranthambore from "../assets/images/tour/ranthambore.jpg"
import PopularPlace from '../components/PopularPlace/PopularPlace';
import Gallery from '../components/Gallery/Gallery';



export default function Home() {
  var settings = {
    dots: false,
    infinite: true,
    autoplay:false,
    slidesToShow: 4,
    slidesToScroll: 1,
    
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: false,
          dots: true,
          autoplay:true,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: false,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          autoplay: true,
          prevArrow:false,
          nextArrow:false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          prevArrow:false,
          nextArrow:false,
        },
      },
    ],
  };

 
  const destinations = [
    {
      id: 0,
      name: "Agra",
      tours: "5 tours and activities",
      image: agra,
      link: "tour-name",
      shortDes: "",
    },
    {
      id: 1,
      name: "Delhi",
      tours: "9 tours and activities",
      image:delhi2,
      link: "tour-name",
    },
  
    {
      id: 2,
      name: "Jaipur",
      tours: "5 tours and activities",
      image: jaipur,
      link: "tour-name",
    },
  
    {
      id: 3,
      name: "Pushkar",
      tours: "4 tours and activities",
      image: pushkar,
      link: "tour-name",
    },
    {
      id: 4,
      name: "Udaipur",
      tours: "9 tours and activities ",
      image: udaipur,
      link: "tour-name",
    },
    {
      id: 5,
      name: "Jaisalmer",
      tours: "4 tours and activities",
      image: jaisalmer,
      link: "tour-name",
    },
    {
      id: 6,
      name: "Bikaner",
      tours: "6 tours and activities",
      image: bikaner,
      link: "tour-name",
    },
    {
      id: 7,
      name: "Mount-Abu",
      tours: "4 tours and activities",
      image: mountabu,
      link: "tour-name",
    },
    {
      id: 8,
      name: "Ranakpur",
      tours: "4 tours and activities",
      image: ranakpur,
      link: "tour-name",
    },
    {
      id: 9,
      name: "Nepal",
      tours: "4 tours and activities",
      image: nepal,
      link: "tour-name",
    },
    {
      id: 10,
      name: "Orchha",
      tours: "4 tours and activities",
      image: orchha,
      link: "tour-name",
    },
    {
      id: 11,
      name: "Khajuraho",
      tours: "4 tours and activities",
      image: khajuraho,
      link: "tour-name",
    },
    {
      id: 12,
      name: "Varansi",
      tours: "4 tours and activities",
      image: varansi,
      link: "tour-name",
    },
    {
      id: 13,
      name: "Amber Fort",
      tours: "4 tours and activities",
      image: amberfort,
      link: "tour-name",
    },
    {
      id: 14,
      name: "Thar Desert",
      tours: "4 tours and activities",
      image: thar,
      link: "tour-name",
    },
    {
      id: 15,
      name: "Kathmandu",
      tours: "4 tours and activities",
      image: kathmandu,
      link: "tour-name",
    },
    {
      id: 16,
      name: "Ranthambore",
      tours: "4 tours and activities",
      image: ranthambore,
      link: "tour-name",
    },
  ];
  
  return (
    <>
     <Banner/>
   <AdvanceSearch/>
   <Features/>

   {/* tour section */}
   <section className="tours_section slick_slider" >
        <Container>
          <Row>
            <Col md="12">
              <div className="main_heading">
                <h1> Top Destination For Your Vacation </h1>
              </div>
            </Col>
          </Row>

          <Row>
          <Col md="12">
              <Slider {...settings}>
                {destinations.map((destination, inx) => {
                  return (
                    <div className="img-box" key={inx}>

                  
                    <Card>
                      <Card.Img
                        variant="top"
                        src={destination.image}
                        className="img-fluid"
                        alt={destination.name}
                      />
                      <Card.Title>{destination.name}</Card.Title>
                     
                      <span className='tours'>{destination.tours}</span>
                    </Card>
                    </div>
                  );
                })}
              </Slider>
            </Col>
          </Row>
        </Container>
      </section>

      <PopularPlace/>
{/* tour section end */}

      <section className='call_us'>
        <Container>
          <Row className='align-items-center'>
            <Col md={8}>
            <h5 className='title'>CALL TO ACTION</h5>
            <h2 className='heading'>READY FOR UNFORGATABLE TRAVEL. REMEMBER US!</h2>
            <p className='text'>We will provide you the best tour experience of your life.It will be unforgatable.For more information you can contact us. </p>
            </Col>
            <Col md={4} className='text-center mt-3 mt-md-0'>
            <a href="tel:8278612264" className='secondary_btn bounce' rel='no'>call on: +91  8278612264</a>
            </Col>
          </Row>
        </Container>
        <div className="overlay"></div>
      </section>

{/* gallery section start */}
      {/* <section className="tours_section slick_slider">
        <Container>
          <Row>
            <Col md="12">
              <div className="main_heading">
                <h1> Photo Gallery</h1>
              </div>
            </Col>
          </Row>
          <Row>
            <Col md='12'>
            <Gallery/>
            </Col>
          </Row>
          </Container>
          </section> */}
          <Gallery/>
    </>
  )
}
