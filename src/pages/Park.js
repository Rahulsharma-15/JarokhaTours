import React from "react";
import { Carousel } from "react-bootstrap";

import lion3 from "../assets/images/park/lion3.jpg";
import bear from "../assets/images/park/bear.webp";
import panther from "../assets/images/park/panther.jpg";
import ranthambor from "../assets/images/park/ranthambor.jpg";
import tiger from "../assets/images/park/tiger.jpeg";
import deer from "../assets/images/park/deer.jpg";
import elephant from "../assets/images/park/elephant.jpg";
import parrot from "../assets/images/park/parrot.jpg";
import sparrow from "../assets/images/park/sparow.jpeg";
import hipo from "../assets/images/park/hipo.webp";
import bulls from "../assets/images/park/bulls.jpg";
import bird from "../assets/images/park/bird.jpg";
import black from "../assets/images/park/blackpanther.jpg";
import sher from "../assets/images/park/sher.jpg"
import monkey from "../assets/images/park/monkey.png"
import whitetiger from "../assets/images/park/whitetiger.jpg"

import "../pages/fairs.css";

export default function Park() {
  return (
    <>
      <section className="slider">
        <Carousel variant="dark">
          <Carousel.Item>
            <img src={lion3} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  BEAUTIFUL PLACE <span id="sliderclr">TO VISIT</span>
                </h5>
                <p className="sub_text">
                  India boasts 106 national parks, vital for preserving
                  biodiversity, protecting endangered species, and promoting
                  ecotourism, <br /> covering around 1.35% of the country's
                  geographical area.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img src={bear} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  DIFFERENT <span id="sliderclr">TYPES OF ANIMALS </span>
                </h5>
                <p className="sub_text">
                  India's national parks are renowned for their diverse
                  wildlife, including the Bengal tiger, Indian rhinoceros, and{" "}
                  <br /> Asiatic lion, with specific parks like Kaziranga and
                  Ranthambore being famous for their tiger and rhino
                  populations, respectively.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={panther} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  FEEL <span id="sliderclr"> THE WILD LIFE</span>
                </h5>
                <p className="sub_text">
                  Boasts the highest density of tigers in the world and is home
                  to around 37 mammal, <br /> 250 bird, and 80 butterfly
                  species.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={ranthambor} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  BEAUTY <span id="sliderclr">OF FOREST</span>
                </h5>
                <p className="sub_text">
                  The Bengal tiger was chosen as India's national animal due to
                  its elegance, strength, <br /> agility, and colossal power.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              src={tiger}
              className="mandor d-block w-100"
              alt="First slide"
            />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  WILD LIFE <span id="sliderclr">TOUR FOR YOU</span>
                </h5>
                <p className="sub_text">
                  National parks are designated areas to conserve the natural
                  environment, providing safe habitats for flora and fauna,{" "}
                  <br /> and prohibiting human activities like hunting,
                  deforestation, and industrialization.
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </section>
      {/* park section  */}

      <section className="visit-park">
        <div className="park-hed">
          <h1>TOURS IN THE NATIONAL PARKS OF INDIA </h1>
          <h3>Blending wildlife, adventure and local life</h3>
          <p>
            Jarokhatours offers trips to the best parks in India where you will
            have every chance to see rare species up close, such as tigers,
            gaurs, chital, pangolins, etc.
          </p>
        </div>
        {/*1 park details */}
        <div className="park-details">
          <div
            class="row featurette"
            d-flex
            justify-content-center
            align-items-center
          >
            <div class="rajaji">
              <h2 class="head1">RANTHAMBORE</h2>
              <div className="contant">
                <div className="parkdis">
                  <p>
                    Ranthambore National Park is located in the state of
                    Rajasthan. It is one of the five national parks in this
                    northwestern Indian state. It was established on January 1,
                    1980. Located not far from Jaipur and 10 km from Sawai
                    Madhopur, it offers extraordinary landscapes of lakes and
                    cliffs and covers an area of ​​nearly 400 km². It is
                    renowned for being one of the best places to observe
                    wildlife in India. <br />
                    The tiger is not the only attraction of Ranthambhore, there
                    is a wide variety of birds, and is also an oasis for many
                    other species: panthers, leopards, spotted deer, and various
                    species of deer, hyenas, jackals, wild cats, crocodiles,
                    wild boars, bears.
                  </p>
                  <h3>Safaris in Ranthambore National Park</h3>
                  <p>
                    Jeep safari, walking, rickshaw ride, boat ride, bird
                    watching, visiting local cultures.
                  </p>
                  <h3>Best times</h3>
                  <p>
                    Open between October and June. Closed outside of these
                    periods. Best time to visit: December-April and March-April.{" "}
                    <br />
                    Be careful, extremely hot summers and very cold winters.
                  </p>
                  <h3>How to get there</h3>
                  <br />
                  <span id="source">By air :</span> Nearest airport, Jaipur (165
                  km). <br />
                  <span id="source">By train :</span>Sawai Madhopur Railway
                  Station is 10 km away and is located on the Delhi-Mumbai
                  highway. There are also railway stations in Delhi, Jaipur and
                  Agra for direct access. <br />
                  <span id="source">By Road:</span>Allow 4 hours drive. Bus
                  network connecting Sawai Madhopur. Reach Jaipur road, take
                  NH12 to Tonk via Sanganer and reach Ranthambore National Park.
                </div>
                <div class="deer">
                  <img src={deer} />
                </div>
              </div>
            </div>
          </div>
          {/* 2 park details */}
          <div class="row featurette">
            <div class="col-md-7 order-md-2">
              <h2 class="featurette-heading fw-normal lh-1">CORBETT</h2>
              <div className="parkdis">
                <p>
                  The majestic Corbett National Park is located in the foothills
                  of the Himalayas. It is home to a significant variety of flora
                  and fauna. Corbett National Park is famous for its wild
                  population of tigers, leopards, and elephants.
                </p>
                <br />
                <p>
                  The park was established on August 8, 1936, as Hailey National
                  Park. In 1952, five years after India's independence, it
                  became Ramganga National Park, named after the Ramganga River,
                  which flows through it for most of its length. In 1957, it was
                  given yet another name, Corbett National Park, in honor of Jim
                  Corbett, the legendary hunter turned wildlife conservationist
                  best known for his tiger and leopard hunts in the Kumaon and
                  Garhwal regions.
                </p>
                <h3>Safaris in Jim Corbett National Park</h3>
                <p>
                  Elephant safari in jungle and jeep safari, Kosi river rafting,
                  river bridge jumping.
                </p>
                <h3>Best times</h3>
                <p>From November 15 to June 15.</p>
                <h3>How to get there</h3>
                <span id="source">By Air :</span>The nearest airport to the park
                is Phoolbagh, Pantnagar is 80 km away. The nearest international
                airport is in Delhi. Delhi is connected to major Indian and
                international cities through several daily flights. <br />
                <span id="source">By train :</span>The nearest railway station
                is Ramnagar, accessible from Delhi by the Ranikhet Express. The
                journey from Delhi takes about 6-7 hours. <br />
                <span id="source">By Road:</span>Dhikala is 300 km from Delhi,
                145 km from Lucknow and 51 km from Ramnagar. The Delhi route
                spans Hapur-Murababad-Ramnagar.
                <h3>Distances to nearby towns</h3>
                <span id="source">Ramangar:</span>12km <br />
                <span id="source">Nainital:</span>105km <br />
                <span id="source">Ranikhet:</span>112km <br />
                <span id="source">Delhi:</span>260km
              </div>
            </div>
            <div class="elephant col-md-5 order-md-1">
              <img src={elephant} />
            </div>
          </div>
          {/* 3rd park details */}
          <div
            class="row featurette"
            d-flex
            justify-content-center
            align-items-center
          >
            <div class="DUDHWA">
              <h2 class="head1">DUDHWA</h2>
              <div className="contant">
                <div className="parkdis">
                  <p>
                    Southeast of Corbett, at the foot of the Nepalese Himalayas,
                    lies Dudhwa National Park, a dense jungle where tigers are
                    numerous and herbivores abound. Dudhwa National Park is home
                    to one of the most beautiful Sal (large Asian tree) trees in
                    India's forests. This park is the stronghold of the
                    barasingha (swamp deer), which tends to live in large herds.
                    India is the only country where this species of deer is
                    found. <br />
                    Dudhwa National Park covers an area of ​​490 km. In 1976,
                    the park had a population of 50 tigers, 41 elephants and 76
                    bears, apart from five species of deer, more than 400
                    species of birds, crocodiles and other species of mammals
                    and reptiles.
                  </p>
                  <h3>Safaris in Dudhwa National Park</h3>
                  <p>
                    You can rent jeeps and minibuses to get around the park. You
                    can also enjoy elephant rides throughout the park. These are
                    usually mahouts.
                  </p>
                  <h3>Best time</h3>
                  Between November and May. <br />
                  The park remains open to the public from November to June,
                  although May and June are a bit too warm. When visiting the
                  park during the winter, remember to bring warm clothes; it can
                  get very cold, especially between December and February.
                  <h3>How to get there</h3>
                  <span id="source">By air :</span>Lucknow is the nearest
                  airport. Indian Airlines operates several flights to Lucknow
                  from major cities across the country.
                  <br />
                  <span id="source">By train :</span>The nearest lines are
                  Dudhwa (4 km), Palia (10 kms) and Mailani (37 kms), but the
                  most convenient way would be for you to travel to Lucknow and
                  take the nearest train from these stations. <br />
                  <span id="source">By Road:</span>Buses connect Palia to
                  Lakhimpur Kheri, Shahjahanpur, Bareilly, and Delhi. Buses run
                  frequently between Palia and Dudhwa. To start your day in
                  Dudhwa, it is advisable to travel to Nepal Airport and take
                  one of the many transport options available from there. By
                  road from Delhi, take the NH24 to Shahjahanpur via Ghaziabad,
                  Moradabad, Rampur, and Bareilly. A district road from here
                  takes you to Dudhwa via Pawayan, Kutar, Mailani, Bhira, and
                  Palia. <br />
                  <h3>Distances from major cities</h3>
                  <span id="source">Ramangar:</span>50km <br />
                  <span id="source">Lucknow:</span>182km <br />
                  <span id="source">Delhi:</span>410km
                </div>
                <div class="forest">
                  <img src={parrot} />
                </div>
              </div>
            </div>
          </div>
          {/* 4th park details */}
          <div class="row featurette">
            <div class="col-md-7 order-md-2">
              <h2 class="featurette-heading fw-normal lh-1">ROYAL BARDIA</h2>
              <div className="parkdis">
                <p>
                  Bardia National Park covers 968 km² of the Terai in Nepal and
                  is the largest wilderness area in the Terai. It provides
                  excellent habitat for over 30 different mammal species,
                  including the Bengal tiger, one-horned rhinoceros, wild
                  elephant, swamp deer, and blackbuck. Other endangered species
                  include the gharial crocodile and the Gangetic river dolphin.
                  200 bird species and several snake species are also found in
                  the park.
                </p>
                <br />
                <p>
                  The park's lodges offer comprehensive flora and fauna tours
                  lasting three or more days, including accommodation, meals,
                  activities, park entrance fees, and more. Jungle exploration
                  will be accompanied by naturalists and guides.
                </p>
                <h3>Safaris in Bardia National Park</h3>
                <p>
                  Jeep safari, elephant safari, canoe rides, jungle walks, bird
                  watching, guide. A two-night stay is the minimum for a Bardia
                  experience, and for wildlife enthusiasts, an extra day is
                  worth it.
                </p>
                <h3>Best times</h3>
                <p>
                  October to April. Lodges operate year-round, except during the
                  monsoon season (June - September) when most are closed.
                </p>
                <h3>How to get there</h3>
                <span id="source">By Air :</span>The fastest way to reach the
                park is to fly from Kathmandu to Nepalganj. <br />
                <span id="source">By Road:</span>By car, by road from Kathmandu
                or Pokhara, allow 12-14 hours from Kathmandu and 8-9 hours from
                Pokhara. Possibility of taking the bus between Butwal and
                Bardia, several per day except during festival periods.
                <h3>Distances to major cities</h3>
                <span id="source">Agra:</span>368.5km <br />
                <span id="source">Varanasi:</span>372.4km <br />
                <span id="source">Kathmandu:</span>383km <br />
                <span id="source">Jaipur:</span>582.7km
              </div>
            </div>
            <div class="sparrow col-md-5 order-md-1">
              <img src={sparrow} />
            </div>
          </div>
          {/* 5th park details */}
          <div
            class="row featurette"
            d-flex
            justify-content-center
            align-items-center
          >
            <div class="ROYAL-CHITWAN">
              <h2 class="head1">ROYAL CHITWAN</h2>
              <div className="contant">
                <div className="parkdis">
                  <p>
                    At the foot of the Himalayas, Chitwan, meaning "the heart of
                    the jungle", is the oldest in Nepal, and one of the last
                    intact vestiges of the "Terai". <br />
                    It is Nepal's first national park, established in 1973,
                    which preserves a unique ecosystem. The park covers an area
                    of ​​932 km² and is located in the subtropical inland Terai
                    plains of south-central Nepal. The park is a UNESCO World
                    Heritage Site. <br />
                    The Chitwan Valley was once known for big game hunting and
                    was managed exclusively as a game reserve for prime
                    ministers and their guests until 1950. In 1963, the area
                    south of Rapti was demarcated as a rhino sanctuary. In 1970,
                    its last king, Mahendra, approved the creation of the Royal
                    Chitwan National Park.
                  </p>
                  <h3>Safaris in Chitwan National Park</h3>
                  <p>
                    Allow 2 to 3 days for your stay in this park. Activities
                    include elephant safaris, canoeing, bird watching, and
                    guided tours. Meet local guides and enjoy an enriching
                    cultural experience. Discover the Nepalese ecosystem.
                  </p>
                  <h3>Best times</h3>
                  <p>October to February.</p>
                  <h3>How to get there</h3>
                  <br />
                  <span id="source">By air :</span>There are daily flights from
                  Kathmandu to Bharatpur with a duration of 35 minutes. <br />
                  <span id="source">By Road:</span> Bus or car to Kathmandu: 6
                  hrs. Chitwan is easily accessible from Kathmandu and is
                  connected by the Bharatpur and Saurana National Highway.
                </div>
                <div class="hipo">
                  <img src={hipo} />
                </div>
              </div>
            </div>
          </div>
          {/* 6th park details */}
          <div class="row featurette">
            <div class="col-md-7 order-md-2">
              <h2 class="featurette-heading fw-normal lh-1">KAZIRANGA</h2>
              <div className="parkdis">
                <p>
                  Located on the edge of the Himalayas, this park, declared a
                  nature reserve in 1908, is a UNESCO World Heritage Site. It is
                  one of the most beautiful in the world. Two-thirds of the
                  world's rhino population lives here, and it boasts the highest
                  density of tigers in the world.
                </p>
                <br />
                <p>
                  Kaziranga National Park covers an area of ​​430 km. It is a
                  vast expanse of swamps, elephant grass meadows, and tropical
                  forests. Kaziranga is also a bird paradise. Thousands of
                  migratory birds descend on the lakes and marshy areas during
                  the winters. Kaziranga is also one of the best places to see
                  wildlife giants such as the tiger, barasingha, Asian elephant,
                  and buffalo.
                </p>
                <h3>Safaris in Kaziranga National Park</h3>
                <p>
                  Elephant safari, jeep safari, bird watching, guided tours.
                </p>
                <h3>Best times</h3>
                <p>Mid-November to early April.</p>
                <h3>How to get there</h3>
                <span id="source">By Air :</span>The nearest airport, Jorhat (96
                km), is connected by Indian Airlines flights to Kolkata.
                Kolkata, in turn, is connected to all Indian and international
                cities, including Delhi, Mumbai, Bangalore, and Chennai. Another
                airport to access the park is Guwahati, which is well connected
                to Indian cities. <br />
                <span id="source">By Road:</span>From Kaziranga (Kohora) to
                Jorhat, 96 km, and Furkating is 75 km away. Regular buses from
                Guwahati, Jorhat, Furkating stop at Kohora, 5 km outside the
                park. To reach Guwahati by road, take NH37 to Kaziranga via
                Dispur, Nagaon, Jakhalabanda and Hatihkuli.
                <h3>Distances to major cities</h3>
                <span id="source">Guwahati:</span>230 km <br />
                <span id="source">Kolkata:</span> 704 km
                <br />
              </div>
            </div>
            <div class="bulls col-md-5 order-md-1">
              <img src={bulls} />
            </div>
          </div>
          {/* 7th park details */}
          <div
            class="row featurette"
            d-flex
            justify-content-center
            align-items-center
          >
            <div class="sariska">
              <h2 class="head1">SARISKA</h2>
              <div className="contant">
                <div className="parkdis">
                  <p>
                    This park is located along the Alwar district of Rajasthan
                    by the Aravalli Hill ranges. Although larger than
                    Ranthambhore (800 km² in total), it has fewer tigers, but
                    has a similar topography. In 1979, it became the Sariska
                    Tiger Reserve. It is composed of hills and narrow valleys.
                    Historical monuments and ruins demonstrate Sariska's
                    symbolic past. <br />
                    Sariska is home to many carnivores, including leopards,
                    hyenas, jackals, and tigers. Sariska is also well known for
                    its rhesus monkey population, which are found in large
                    numbers around Talvriksh. Antelopes, deer, fallow deer, and
                    wild pigs can also be seen. Birdlife includes peacocks,
                    eagles, partridges, stilts, spoonbills, herons, storks,
                    ducks, and even a few crocodiles.
                  </p>
                  <h3>Safaris in Sariska National Park</h3>
                  <p>Jeep safari, boat ride.</p>
                  <h3>How to get there</h3>
                  <br />
                  <span id="source">By air :</span>Jaipur is the nearest airport
                  to Sariska (107 km). <br />
                  <span id="source">By train :</span>The nearest railway station
                  is Alwar (37 km). <br />
                  <span id="source">By Road:</span>You can reach the city of
                  Alwar in a four-hour drive from Delhi and a three-hour drive
                  from Jaipur. Buses are available from Jaipur and Delhi. You
                  can also hire a private car or jeep to enter Sariska. Sariska
                  is connected to all cities in Rajasthan.
                </div>
                <div class="tiger">
                  <img src={tiger} />
                </div>
              </div>
            </div>
          </div>
          {/* 8th park details */}
          <div class="row featurette">
            <div class="col-md-7 order-md-2">
              <h2 class="featurette-heading fw-normal lh-1">
                KEOLADEO GHANA BIRD SANCTUARY
              </h2>
              <div className="parkdis">
                <p>
                  Keoladeo National Park is located in the Bharatpur district of
                  Rajasthan, on the edge of the Thar Desert. It is well known as
                  the Bharatpur Bird Sanctuary. <br />
                  Keoladeo National Park is known as a bird paradise, with over
                  380 resident and migrant species, some of which come from
                  Siberia and Central Asia. Keoladeo Ghana National Park is also
                  an excellent place to spot mammals.
                </p>
                <br />
                <p>
                  This marshy terrain has a very warm climate. Summers are
                  always hot and winters are not very cold. Bring light clothing
                  during the summers and woolens during the winters.
                </p>
                <h3>Keoladeo Ghana National Park Safaris</h3>
                <p>
                  Cycling, boating on the lake, rickshaw, but the best way to
                  visit this park is still walking.
                </p>
                <h3>Best times</h3>
                <p>
                  Open all year round, but it is best to visit this place
                  between August and November and November to March.
                </p>
                <h3>How to get there</h3>
                <span id="source">By Train :</span>Furkating railway station is
                75 km away and Bharatpur is 6 km from the park.
                <br />
                <span id="source">By Road:</span>Easily accessible by bus from
                Guhawati. Connected by road to Agra (56 km, 2 hrs), Delhi (176
                km, 5 hrs) and Jaipur (176 km, 6 hrs), and Fatehpur Sikri (2
                hrs).
              </div>
            </div>
            <div class="bird col-md-5 order-md-1">
              <img src={bird} />
            </div>
          </div>
{/* 9th park details */}
<div class="row featurette">
            <div class="col-md-7 order-md-2">
              <h2 class="featurette-heading fw-normal lh-1">
               SASAN GIR
              </h2>
              <div className="parkdis">
                <p>
                Gir National Park, located in Gujarat, covers an area of ​​258 km², comprising a total protected area of ​​1,412 km². <br />

The uniqueness of this park lies in the fact that it contains the world's last remaining population of Asiatic lions, once widespread. These lions are the ancestors of African lions. In Gir, the last census recorded 359 lions. <br />

To protect this unique and fragile species, scientists have attempted to secure a few pairs to establish a new lion population at another site outside Gujarat. Gujarat, very jealous of its privilege, has always declined its neighbors' requests. Besides lions, it should be noted that leopards are very present, and it is not uncommon to spot them. <br />
                </p>
                <br />
                <h3>Safaris in Sasan Gir National Park</h3>
                <p>
                Lion safari, wildlife viewing, jeep safari, guided tours.
                </p>
                <h3>Best times</h3>
                <p>
                December to March.
                </p>
                <h3>How to get there</h3>
                <span id="source">By Train :</span> The nearest lines are Sasan Gir and Veraval, while the most convenient railway station is connected to Rajkot from Delhi and Mumbai. Another station is located at Junagadh, connected to Ahmedabad.
                <br />
                <span id="source">By Road:</span>Buses are available from Junagadh and Veraval between November and June. To reach the park from Ahmedabad, take NH8A to Chotila via Bagodra, Limbdi and Sayla, NH8B to Jetpur via Rajkot and Gondal, NH8D to Junagadh via Vadal. From there, take the district road to Sasan Gir via Khadia and Mendarda. Buses run between Ahmedabad and Junagadh. From there, a minibus will take you to Sasan Gir.
              </div>
            </div>
            <div class="bird col-md-5 order-md-1">
              <img src={sher} />
            </div>
          </div>


{/* 10th park details */}
<div
            class="row featurette"
            d-flex
            justify-content-center
            align-items-center
          >
            <div class="DUDHWA">
              <h2 class="head1">MUTHANGA</h2>
              <div className="contant">
                <div className="parkdis">
                  <p>
                  An ideal destination for viewing herds of wild elephants, the Muthanga Sanctuary adjoins the protected area of ​​the Nagarhole National Park system and the Bandipur Tiger Reserve in the neighboring state of Karnataka and Tamil Nadu. Spread over 345 square kilometers, this sanctuary is rich in flora and fauna and is part of the "Project Elephant" program. <br />



Elephants roam freely here and tigers are often spotted. Various species of deer, monkeys, birds, etc. also live here. The trees and plants in the sanctuary are typical of South India. Muthanga offers you a chance to see these roaming animals. <br />
                  </p>
                  <h3>Safaris in Dudhwa National Park</h3>
                  <p>
                  Elephant safari, jeep safari, bird watching, guide.
                  </p>
                  <h3>Best time</h3>
                  June to October.
                  <h3>How to get there</h3>
                  <span id="source">By air :</span>Karipur Kozhikode International Airport, nearly 120 km from Sulthan Bathery.
                  <br />
                  <span id="source">By train :</span>Nearest railway station, Kozhikode, 97 km. <br />
                  <span id="source">By Road:</span>Reaching this sanctuary by road is very easy as Muthanga is well connected to the rest of Kerala through an extensive road network. <br />

                </div>
                <div class="forest">
                  <img src={monkey} />
                </div>
              </div>
            </div>
          </div>

          {/* 11th park details */}
          <div class="row featurette">
            <div class="col-md-7 order-md-2">
              <h2 class="featurette-heading fw-normal lh-1">KANHA</h2>
              <div className="parkdis">
                <p>
                Kanha National Park is a tiger reserve located in the Balaghat and Mandla districts of Madhya Pradesh. This park covers an area of ​​approximately 940 km² in the two districts of Balaghat and Mandla. This national park has a large population of Barasingha (Duvaucel's deer) along with the Royal Bengal tiger. It is also home to numerous wild dogs, leopards, and sloth bears.
                </p>
                <br />
                <p>
                Spotting wildlife is always a matter of luck, but Kanha is so rich in wildlife that luck is on your side. Birds won't escape your notice. There are 175 varieties in Kanha, so if you're a birdwatcher, expect to see plenty. You can also easily spot a porcupine, numerous monkeys, mongooses, hyenas, wild cats, leopards, as well as the majestic Gaur (Indian bison) and wild pigs.
                </p>
                <h3>Safaris in Jim Corbett National Park</h3>
                <p>
                Jeep safari, elephant safari (best way for viewing), wildlife viewing, picnic on the riverbanks.
                </p>
                <h3>Best times</h3>
                <p>March and April are the driest months of the year, which is why animals spend their time near the lake.</p>
                <p>April to June and November to January.</p>
                <h3>How to get there</h3>
                <span id="source">By Air :</span>Nearest Airport: Jabalpur and Nagpur (266 km) are the most conveniently connected airports to Mumbai. Flights run daily from Delhi to Nagpur and Mumbai to Nagpur. Jet Airways also operates daily flights from Mumbai and Delhi to Nagpur to Nagpur. <br />
                <span id="source">By train :</span>Jabalpur (169 km/4 hours) is the nearest station.<br />
                <span id="source">By Road:</span>Regular bus services are available from Jabalpur to Kanha (175 km). Cars can be booked from all nearby towns to reach Kanha, but an off-road vehicle is recommended. Kanha National Park is well connected to Jabalpur (175 km), Khajuraho (445 km), Nagpur (270 km), Mukki (25 km), and Raipur (219 km). There are several entrances to the park: Koshi - Kanha (9 km), Kishi - Katia (4 km), and Kishi - Mukki (32 km).
                <h3>Distances to nearby towns</h3>
                <span id="source">Jabalpur:</span>175 km <br />
                <span id="source">Raipur:</span>219 km <br />
              </div>
            </div>
            <div class="elephant col-md-5 order-md-1">
              <img src={whitetiger} />
            </div>
          </div>
          {/* park details end */}
        </div>
      </section>
    </>
  );
}
