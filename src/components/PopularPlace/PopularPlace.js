import React from "react";
import '../PopularPlace/popular-place.css';
import { Card, Container, Stack, Row, Col, val } from "react-bootstrap";
import agra from "../../assets/images/popular/agra.jpeg";
import middle from "../../assets/images/popular/middle.jpg";
import desart1 from "../../assets/images/popular/desart1.avif";
import lack from "../../assets/images/popular/lack1.webp";
import pushkar from "../../assets/images/popular/pushkar5.jpg";
import khaju from "../../assets/images/popular/khaju.jpg";
import chittor from "../../assets/images/popular/chittor.jpg";
import ranakpur from "../../assets/images/popular/ranakpur.jpg";

const populars = [
  {
    id: 0,
    title: "Rajasthan and Middle India",
    image: middle,
    location: "Delhi,Mandawa,Bikaner, Jaisalmer,Jodhpur,Mount-Abu,Ranakpur,Udaipur, Chittorgarh,Bundi, Pushkar,Jaipur, Ranthambore,Agra, Orchha,Khajuraho, varansi",
    category: ["Escorted Tour", "Rail Tour"],
    days: "29 days - 28 nights(4-week)",
    price: 2500,
    afterDiscount: 2272,
    rating: 3,
    reviews: 5,
  },
  {
    id: 1,
    title: "Middle Rajasthan and India",
    image: desart1,
    location: "Delhi,Mandawa,Bikaner, Jaisalmer,Jodhpur,Mount-Abu,Ranakpur,Udaipur, Pushkar,Jaipur,Karouli, Bharatpur,Agra",
    category: ["River Cruise", "Wildlife"],
    days: "22 days - 21 nights(3-week)",
    price: 1500,
    afterDiscount: 1400,
    rating: 4,
    reviews: 9,
  },
  {
    id: 2,
    title: "Middle India and South Rajasthan",
    image: lack,
    location: "Delhi,Agra,Jaipur,Pushkar,Udaipur,Jodhpur,  Jaisalmer,Bikaner, Mandawa",
    category: ["Escorted Tour", "River Cruise"],
    days: "15 days - 14 nights(2-week)",
    price: 1000,
    afterDiscount: 945,
    rating: 4,
    reviews: 9,
  },
  {
    id: 3,
    title: "North and South India",
    image: agra,
    location: "Delhi,Agra,Bandhavgarh, kanha,Jabalpur,Varansi, Kathmandu,Himalayas",
    category: ["River Cruise", "Rail Tour"],
    days: "15 days - 14 nights(2-week)",
    price: 2000,
    afterDiscount: 1850,
    rating: 5,
    reviews: 20,
  },
  {
    id: 4,
    title: "North India and Rajasthan",
    image: pushkar,
    location: "Delhi,Agra,Jaipur, Pushkar",
    category: ["River Cruise", "Tour & Cruise"],
    days: "8 days - 7 nights(1-week)",
    price: 500,
    afterDiscount: 410,
    rating: 3,
    reviews: 12,
  },
  {
    id: 5,
    title: "North and South India",
    image: khaju,
    location: "Goa,Tamilnadu,Gujrat, Himachal ",
    category: ["Escorted Tour", "Wildlife"],
    days: "5 days - 4 nights",
    price: 93,
    afterDiscount: 0,
    rating: 3,
    reviews: 12,
  },
  {
    id: 6,
    title: "Different places in India",
    image: chittor,
    location: "Delhi,Rajasthan,Jammu & Kashmir,Shimla",
    category: ["Escorted Tour", "Wildlife"],
    days: "1 day - 1 night",
    price: 42,
    afterDiscount: 0,
    rating: 5,
    reviews: 18,
  },
  {
    id: 7,
    title: "South India",
    image: ranakpur,
    location: "Ranakpur,Tamilnadu, Andhra Pradesh, Charminar",
    category: ["Rail Tour", "Tour & Cruise"],
    days: "1 night",
    price: 99,
    afterDiscount: 0,
    rating: 4,
    reviews: 22,
  },
];

export default function PopularPlace() {
  return (
    <section className="popular">
      <Container>
        <Row>
          <Col md="12">
            <div className="main_heading">
              <h1>Best Tour Packages</h1>
            </div>
          </Col>
        </Row>
        <Row>
          {populars.map((val, inx) => {
            return (
             <Col className="popular-col mb-5" key={inx}>

                <Card className="rounded-2 shadow-sm">
                  <Card.Img
                    variant="top"
                    src={val.image}
                    className="img-fluid"
                    alt={"image"}
                  />
                  <Card.Body>
                    <Card.Text>
                      <i className="bi bi-geo-alt"></i>
                      <span className="text">{val.location}</span>
                    </Card.Text>
                    <Card.Title className="title1">{val.title}</Card.Title>
                    <p className="review">
                      <span>
                        <i className="bi bi-star-fill me-1"></i>
                      </span>
                      <span className="rating">{val.rating}</span>
                      <span className="reviews">( {val.reviews} reviews)</span>
                    </p>
                   <div className="cat">
                    {val.category.map((cat, index) => {
                      return <span key={index} className={cat.replace(/ .*/, "") + "badge"}>{cat}</span>;
                    })}
                     </div>
                  </Card.Body>

                  <Card.Footer className="py-4">
                    {val.afterDiscount ? (
                      <p className="text-decoration-line-through">
                        €{val.price.toFixed(2)}
                      </p>
                    ) : (
                      ""
                    )}

                    <Stack
                      direction="horizontal"
                      className="justify-content-between mt-3"
                    >
                      <p>
                        Per Person €{" "}
                        <b>
                          {val.afterDiscount
                            ? val.afterDiscount.toFixed(2)
                            : val.price.toFixed(2)}
                        </b>
                      </p>
                      <p>
                        <i className="bi bi-clock"></i>
                        {val.days}
                      </p>
                    </Stack>
                  </Card.Footer>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
}
