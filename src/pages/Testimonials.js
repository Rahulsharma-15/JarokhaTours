import React from "react";
import "../pages/testimonials.css"
import { Helmet } from "react-helmet";

export default function Testimonials() {
  return (
    <>
     <Helmet>
        <title>Traveler Testimonials | Rajasthan Tours</title>
        <meta
          name="description"
          content="Read authentic travel testimonials from happy visitors who experienced the magic of Rajasthan with Jarokhatours. Explore Udaipur, Jodhpur, Jaipur, and more."
        />
        <meta
          name="keywords"
          content="Rajasthan travel reviews, Jarokhatours testimonials, Udaipur reviews, India tour feedback, Jaipur trip stories"
        />
        <meta name="author" content="Jarokhatours" />
      </Helmet>
      <div className="testimonials">
        <h1>Testimonials</h1>
        <div className="first">
          <h3>Mrs. LEDESMA(Geneva, Oct. 2012)</h3>
          <p>
            It was a bit by chance that we discovered Jarokhatours and it must
            be said that luck was with us. A perfect organization, tailor-made
            to our wishes, with a driver, Harpal, very professional, very
            friendly, attentive to ensure our stay went as well as possible.
            Which the entire Sharma team, Maria and him, succeeded in doing.
            There were 2 of us and we will keep a wonderful memory of Rajasthan.
            So many contrasting images, so many colors, so many architectural
            wonders! And the famous grandiose Taj Mahal...
          </p>
          <p>
            After more than a week back, all these images are still waltzing
            through my head and I think for a long time to come!
          </p>
          <p>
            The distances are long, and I regret not having had more time to
            explore and enjoy. Ten days for the Rajasthan tour is a bit short.
          </p>
          <p>
            My favorite city was Udaipur, and the Pichola Hotel is a must-see.
            In Ranakpur, the Jain temple is also a marvel. However, the camel
            ride at the Golden Camp is rather frustrating. It seems abandoned!
          </p>
          <p>
            Despite everything, a big thank you to the Jarokhatours team who
            allowed us to experience fabulous moments.
          </p>
        </div>
        <div className="second">
          <h3>P. and J. BLANC Bordeaux(February 2012)</h3>
          <p>Before leaving, we received excellent information and advice for a successful stay. The proposed tour fully satisfied us and met our expectations.</p>
          <h5>Hilights of the trip:</h5>
          <p>Udaipur, Haveli hotel "Pichola Lake", with view on the lake, its location allows to be immediately on the street, where we had very nice encounters with the Indians, do not miss the visit of the City Palace</p>
          <p>Jodhpur, the Mehrangarh fort is worth seeing, also a very nice hotel, Ranbanka Palace, with swimming pool, massage parlor, shops, good restaurant.</p>
          <p>Jaipur and Amber Fort, Wind Palace, Khandela Haveli Hotel, beautiful hotel.</p>
          <p>Agra and the Taj Mahal.</p>
          <p>Archha, the sweetness of life, good contact with the locals.</p>
          <p>Khajuraho very beautiful grandiose temples.</p>
          <p>Bikaner, and the rat temples.</p>
          <p>Regrets not having had lunch and spent a day or even a night in Samode, a wonderful palace, also not having gone on safari.</p>
          <p>Not forgetting Makhan and Sharma with whom we had a great time!</p>
        </div>
        <div className="third">
          <h3>Mr. JM CHAPLAIN</h3>
          <p>We sincerely thank you for allowing us to discover your region in ideal conditions corresponding to our desire to travel away from the tourist crowds. We appreciated the availability, discretion and kindness of Makhan, at our disposal at all times to allow us to discover the wonders of Rajasthan, the splendor of the Taj Mahal in Agra (despite the fog) and the unusual character of Varanasi... The care taken in the choice of hotels allowed us to relax in exceptional places after often long stages given the dense program that we had chosen and unimaginable traffic conditions in Europe!</p>
          <p>Thanks to the entire Jarokhatours team.</p>
        </div>
        <div className="fourth">
          <h3>G. and D. PUTFIN, M. BAROTEAUX, F. DELESPINE Galluis <br /> (November 2010)</h3>
          <p>There are 4 of us who were tempted by this adventure, and we are delighted with our trip, so we can only recommend this option. Every day new discoveries, very diverse landscapes and superb sites, a country full of contrasts.... in short, an unforgettable trip. But it is also the organization that we want to salute: a comfortable car driven by our excellent driver Makhan, flawless support (drinks, treats, stops on request....), a complicity that is created throughout the stay. French-speaking guides for visiting the main sites. Competitive prices compared to large agencies, with the advantage of the small group. Don't hesitate, it's great!</p>
        </div>
        <div className="fifth">
          <h3>H. and MP PARAT <br />

(Toulon, September 2008)</h3>
<p>When we wanted to go to India, we were horrified by the number of agencies! We wondered how to select them when we thought that word of mouth was the safest way! And here we are, off for 3 weeks with JAROKHATOURS, which friends had highly recommended. They were right, they were super efficient, mother hen, attentive, etc. We visited all of Rajasthan and the Taj Mahal in Agra. SUPERB! What a beautiful region! Our eyes are still full of images of palaces, fortresses, very varied nature, the desert on one side and beautiful lakes further away. We felt emotions everywhere, from the sumptuous colors of the saris to the sculptures, the architecture of the palaces, the beauty of the Aravelli mountains. I had a small tape recorder to record my impressions on the spot and I said every day: "it's even more beautiful than yesterday!" "It's so different from home! The Indians are so touching, they're so kind. This trip made us think about our way of life in the West...</p>
        </div>
      </div>
    </>
  );
}
