import React from "react";
import Reactdom from 'react-dom/client'
import { Link } from "react-router-dom";

function Home(){
  return(
    
    <div>
      <h1>Ooty – The Queen of Hill Stations</h1>
      <Link to="/BGImage">BGImage</Link>
      <ul>
        <li>Ooty, officially known as Udhagamandalam, is a charming hill station in the Nilgiris district of Tamil Nadu</li>
      <li>It is famous for its misty hills, lush tea gardens, and cool, pleasant weather—especially compared to the plains</li>
      <li>The Nilgiri Mountain Railway, a UNESCO World Heritage site, offers scenic rides through forests and hills</li>
      <li>Botanical Gardens in Ooty is home to exotic plants, rare trees, and a 20 million year old fossilized tree</li>
      <li>Doddabetta Peak, the highest point in the region, gives panoramic views of the landscape—especially beautiful at sunrise or sunset.</li>
      <li>Ooty Lake is a popular spot for boating, walking around its shoreline, and simply relaxing amid nature</li>
      <li>The Government Rose Garden has thousands of varieties of roses, terraces and beautifully laid-out garden paths</li>
      <li>Pykara Falls and Pykara Lake provide breathtaking scenery and a chance to enjoy waterfalls, boat rides, and nature walks</li>
      <li>Winters are cold and crisp; summer brings mild warmth; monsoon brings lush greenery, making each season unique</li>
      <li>Apart from natural beauty, Ooty also has colonial architecture, vibrant local culture with markets, local tribal communities like the Todas, and delightful cuisine</li>
    </ul>
     <img style={{width:'100%', height:'400px'}} src="http://www.ootytourism.co.in/images/day-package/1-day-ooty/one-day-ooty-tour-local-sightseeing-tour-package-doddabetta-peak-ooty.jpg" alt="web development"/>
    </div>


    
  
  )
}
export default Home