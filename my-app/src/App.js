import React from "react";
import ReactDOM from 'react-dom/client'
import { Link } from "react-router-dom";
import './App.css';

function App() {
  return (
    <div>
      <nav>
         <Link className="link" to="/home">Home</Link>
         <Link className="link" to="/about">About</Link>
         <Link className="link" to="/courses">History</Link> 
         <Link className="link" to="/contact">Tourism</Link>
      </nav >
    <div className="image-container">
      <img style={{height:'500px',width:'100%'}} src="https://images.travelandleisureasia.com/wp-content/uploads/sites/3/2024/01/04194023/untitled-design-50.jpeg" alt="some page" />
      <img style={{height:'500px',width:'100%'}} src="https://www.abcrnews.com/wp-content/uploads/2018/01/Ooty-tour-packages-from-Coimbatore.jpeg" alt="some page" className="background-image" />
      
      <div className="text-overlay">
        <h1>Udhagamandalam</h1>
        <h3>State: Tamil Nadu, IndiaDistrict: Nilgiris DistrictRegion: Western Ghats (Nilgiri Hills)Altitude: About 2,240 meters (7,350 feet) above sea level Nearest City: Coimbatore (about 85 km away)Coordinates: Around 11.41°N latitude, 76.70°E longitude</h3>
        <p> A website is a collection of webpages accessible on the internet.It can contain text, images, videos, and links to other pages.Websites are used for information, business, entertainment, or education.They are identified by a unique domain name like www.example.comWebsites are hosted on servers that store their data.You can access a website using a web browser like Chrome or Firefox.Some websites are interactive, letting users fill forms or shop online.Websites can be personal blogs, company pages, or online stores.They help people connect, learn, and share information worldwide.Modern websites are often designed to be mobile-friendly for easy use on phones and tablets.If you want, I can also make a short, catchy version suitable for Instagram or a reel.</p>
       </div>
    </div>
    <img style={{ width:'100%',height:'400px'}} src="https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/pykara-falls-pykara.jpg" alt="some waterfalls" />
    
  </div>

);


}

export default App;
