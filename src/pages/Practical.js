import React from "react";
import { Helmet } from "react-helmet";
import "./practical.css";
import plane from "../assets/images/practical/airplane.webp";
import phone from "../assets/images/practical/phone.webp";
import food from "../assets/images/practical/food.jpg";
import pasport from "../assets/images/practical/pasport.png";
import doctor from "../assets/images/practical/doctor.jpg";
import card from "../assets/images/practical/cards.webp";
import safty from "../assets/images/practical/safty.webp";
import bag from "../assets/images/practical/bags.webp";
import tax from "../assets/images/practical/tax.jpg";
import notinclude from "../assets/images/practical/notinclude.jpg";

export default function Practical() {
  return (
    <>
      <Helmet>
        <title>Practical Travel Information for India | Tips, Safety & Costs</title>
        <meta
          name="description"
          content="Essential travel tips for India including visa info, health, safety, budgeting, food, and internet access. Prepare for your trip with expert guidance."
        />
        <meta
          name="keywords"
          content="India travel tips, practical information India, visa for India, food in India, safety in India, what to pack for India, internet in India, health advice for India"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://yourdomain.com/practical-information" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelGuide",
            "name": "Practical Information for Traveling in India",
            "description": "Get detailed practical advice on travel to India including food, safety, internet, packing, visas, and health recommendations.",
            "inLanguage": "en",
            "url": "https://yourdomain.com/practical-information",
            "publisher": {
              "@type": "Organization",
              "name": "Your Travel Company",
              "url": "https://yourdomain.com"
            }
          })}
        </script>
      </Helmet>

      <div className="imgslider"></div>
      <div className="parctialhed">
        <h1>PRACTICAL INFORMATION</h1>

        <div className="travel">
          <div className="img">
            <img src={plane} alt="Airplane illustration for budget travel tips" loading="lazy" />
          </div>
          <div className="text">
            <h1>HOW TO TRAVEL CHEAPER?</h1>
            <p>
              Plan to travel with four people. The cost of car fuel, taxes, and driver are inexorable. What will change is dividing this price by the number of travelers. If the total vehicle costs are €400, you'll pay €100 each if there are four of you. That's much cheaper!
            </p>
            <h3>Dry Flight</h3>
            <p>
              Play the competition and plan to buy your ticket (only flight) at least three months in advance to benefit from advantageous prices online. Airfares range from €450 to over €1,000.
            </p>
          </div>
        </div>

        <div className="phone">
          <div className="img2">
            <img src={phone} alt="Phone and internet access in India" loading="lazy" />
          </div>
          <div className="phonetext">
            <h1>TELEPHONE AND INTERNET</h1>
            <p>From France: dial 00 91 + city code + 7 digits of your correspondent.</p>
            <p>From India: Dial 00 33 + 9 digits of your correspondent.</p>
            <p>
              Internet access is very easy from all cities. However, the connection can vary from one place to another, and power outages are frequent. All hotels have internet access, and you can send emails for a few euros. It's also possible in STD shops that pop up all over the streets of major cities.
            </p>
          </div>
        </div>

        <div className="food">
          <div className="img3">
            <img src={food} alt="Indian vegetarian and street food dishes" loading="lazy" />
          </div>
          <div className="foodtext">
            <h1>GASTRONOMY IN INDIA</h1>
            <p>
              There are several cuisines of great variety. A large portion of the population is vegetarian. There are many dishes with sauces, pulses, and spice blends that characterize each recipe. Meat consumption is limited to chicken and lamb, with beef being banned, and pork being eaten only in some southern regions.
            </p>
            <p>
              Food is not expensive at all in India. A meal in a luxury hotel will cost you around ten euros, much cheaper than in France and for the same quality, and €4 per person in a roadside restaurant.
            </p>
          </div>
        </div>

        <div className="leave">
          <div className="img4">
            <img src={pasport} alt="Passport and visa requirements for India" loading="lazy" />
          </div>
          <div className="leavetext">
            <h1>BEFORE YOU LEAVE</h1>
            <h3>Visa</h3>
            <p>
              New arrangements made by the Indian Embassy allow you to apply for your visa online at the following address: www.vfs-in-fr.com
            </p>
            <p>
              Read carefully, all the steps are very well explained and thus make the visa procedure much less complicated than before, especially for provincial residents.
            </p>
            <p>
              Embassy address : Consular Service of the Embassy of India – Visa Service, 20-22 rue Alberic Magnard – 75016 Paris.
            </p>
            <p>
              If you pay for your plane ticket by credit card, remember to keep the card used for payment or its number with you, as you may be asked for it upon boarding.
            </p>
          </div>
        </div>

        <div className="bank">
          <div className="img5">
            <img src={card} alt="Bank card and travel insurance advice" loading="lazy" />
            <img src={doctor} alt="Medical and health preparations before travel" loading="lazy" />
          </div>
          <div className="banktext">
            <h1>Bank</h1>
            <p>
              Consult your bank to find out the exact limit for your weekly bank withdrawals, to avoid the unpleasant surprise of having your credit card blocked for a while.
            </p>
            <h3>Insurance</h3>
            <p>
              By purchasing your plane ticket by credit card, you can be covered for a number of issues, which would overlap with special insurance against baggage theft, for example.
            </p>
            <h3>Health</h3>
            <p>
              1. Schedule a visit to your GP. Depending on your health, they will advise you on medications and ensure vaccinations are up to date.
            </p>
            <p>
              2. Carry an antibacterial hand gel with you. Useful before meals and throughout the day.
            </p>
            <p>3. A mosquito repellent cream.</p>
            <p>4. Your favorite shampoo — it's often of poor quality in India.</p>
          </div>
        </div>

        <div className="safty">
          <div className="img6">
            <img src={safty} alt="Safety precautions and tips for India" loading="lazy" />
          </div>
          <div className="saftytext">
            <h1>Precautions to take</h1>
            <p>1. Be mindful of food and water hygiene.</p>
            <p>2. Bring supplements if you're worried about digestion.</p>
            <p>3. Avoid tap water. Brush with bottled water. Your driver can help keep you supplied.</p>
          </div>
        </div>

        <div className="comfort">
          <div className="img7">
            <img src={bag} alt="Packing bags and comfort items for India" loading="lazy" />
          </div>
          <div className="comforttext">
            <h1>Your Comfort</h1>
            <h3>For your comfort, don't forget:</h3>
            <p>your sunglasses</p>
            <p>cotton clothes</p>
            <p>comfortable shoes</p>
            <p>flip-flops for temple visits</p>
            <p>earplugs to block noise</p>
            <h3>Advice</h3>
            <p>
              Don't pack too many clothes. Hotels offer fast and efficient laundry service. This saves space for souvenirs.
            </p>
          </div>
        </div>

        <div className="tax">
          <div className="img8">
            <img src={tax} alt="Camera tax in Indian tourist spots" loading="lazy" />
          </div>
          <div className="taxtext">
            <h1>Taxes</h1>
            <p>
              Some major temples or tourist sites charge a tax on cameras or video recorders.
            </p>
          </div>
        </div>

        <div className="not-include">
          <div className="img9">
            <img src={notinclude} alt="Services not included in travel packages" loading="lazy" />
          </div>
          <div className="not-includetext">
            <h1>SERVICES NOT INCLUDED</h1>
            <p>Your plane ticket</p>
            <p>Your visa</p>
            <p>Camera taxes</p>
            <p>Exit taxes</p>
            <p>Lunch, dinner, and drinks</p>
            <p>Entrance fees to monuments</p>
            <p>Yoga classes</p>
            <p>Tips and personal expenses</p>
          </div>
        </div>
      </div>
    </>
  );
}