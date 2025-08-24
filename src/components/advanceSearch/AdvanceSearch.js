import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Helmet } from "react-helmet";

import "./search.css";
import { Container, Row, Col, Button, NavLink } from "react-bootstrap";
// import
import CustomDropdown from "../CustomDropdown/CustomDropdown";

const AdvanceSearch = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  const selectedLocation =(value)=>{
    console.log("Location", value)
  }

  const selectedGuest =(value)=>{
    console.log("Guest ", value)
  }

  return (
    <>
    <Helmet>
        <title>Advanced Travel Search | Rajasthan Tour Planner</title>
        <meta
          name="description"
          content="Use our advanced travel search to plan your dream vacation in Rajasthan. Select location, check-in and check-out dates, and number of guests for a tailored experience."
        />
        <meta
          name="keywords"
          content="Rajasthan travel search, holiday booking, custom tour search, check-in date picker, travel guest selection"
        />
      </Helmet>
      <section className="box-search-advance">
        <Container>
          <Row>
            <Col md={12} xs={12}>
              <div className="box-search shadow-sm">
                <div className="item-search">
                  {/*  Using Props to Pass Data */}
                  <CustomDropdown
                    label="Location"
                    onSelect={selectedLocation}
                    options={[
                      "Jaipur, Jodhpur",
                      "Bikaner, Udaipur",
                      "Delhi, Jaisalmer",
                      "Agra, Chittorgrah",
                      "Ajmer, Sawai Madhopur",
                    ]}
                  />
                </div>
                <div className="item-search item-search-2">
                  <label className="item-search-label"> Check in </label>
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    selectsStart
                    startDate={startDate}
                    endDate={endDate}
                   
                    dateFormat="dd, MMMM, yyyy"
                  />
                </div>
                <div className="item-search item-search-2">
                  <label className="item-search-label"> Check Out </label>
                  <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                    selectsEnd
                    startDate={endDate}
                    endDate={startDate}
                    dateFormat="dd, MMMM, yyyy"
                  />
                </div>
                <div className="item-search bd-none">
                  <CustomDropdown
                    label="Guest"
                    onSelect={selectedGuest}
                    options={[
                      "2 adults, 1 children",
                      "	2 adults, 1 children",
                      "2 adults, 3 children",
                    ]}
                  />
                </div>
                <div className="item-search bd-none">
                    <Button className="primaryBtn flex-even d-flex justify-content-center">
                    <i class="bi bi-arrow-up"> Go For Book</i>
                    </Button>

                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AdvanceSearch;
  