import React from "react";
import ReactDOM from 'react-dom/client'
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function Contact() {
  return(
   <div style={{backgroundColor:'#D8BFD8'}}>
    <h1>Highlights of Ooty Tourism:</h1>
     <Link to="/homelocation">Google Maps</Link>
    <img  style={{width:'100%',height:'500px'}}   src="https://p4.wallpaperbetter.com/wallpaper/231/994/424/dawn-at-the-lake-wallpaper-preview.jpg" alt="ooty"/>
    <p> Natural Beauty: Rolling green hills, vast tea plantations, eucalyptus forests, and misty valleys make Ooty a paradise for nature lovers.Ooty Lake: A popular spot for boating and relaxation, surrounded by beautiful eucalyptus trees.Botanical Gardens: Home to thousands of exotic plants and a 20-million-year-old fossilized tree Nilgiri Mountain Railway: A UNESCO World Heritage Site, this toy train ride offers breathtaking views of tunnels, curves, and mountain scenery.Tea Gardens & Tea Museum: Ooty is famous for its aromatic Nilgiri tea; visitors can explore plantations and learn about the tea-making process.Doddabetta Peak: The highest point in the Nilgiris, offering panoramic views of the hills.Rose Garden: One of the largest rose gardens in India with thousands of colorful varieties.Pykara Falls & Lake: A serene location for picnics, photography, and boating Natural Beauty: Rolling green hills, vast tea plantations, eucalyptus forests, and misty valleys make Ooty a paradise for nature lovers.Ooty Lake: A popular spot for boating and relaxation, surrounded by beautiful eucalyptus trees.Botanical Gardens: Home to thousands of exotic plants and a 20-million-year-old fossilized tree Nilgiri Mountain Railway: A UNESCO World Heritage Site, this toy train ride offers breathtaking views of tunnels, curves, and mountain scenery.Tea Gardens & Tea Museum: Ooty is famous for its aromatic Nilgiri tea; visitors can explore plantations and learn about the tea-making process.Doddabetta Peak: The highest point in the Nilgiris, offering panoramic views of the hills.Rose Garden: One of the largest rose gardens in India with thousands of colorful varieties.Pykara Falls & Lake: A serene location for picnics, photography, and boating</p>
   </div>
   
  )
}
export default Contact;
