import React from "react";
import ReactDOM from 'react-dom/client'
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function About(){
  const {id}=useParams()
  
  return(
    <div style={{color:"black",backgroundColor:'#FFEFD5'}}>
      
      <h1>Ooty – The Queen of Hills and Its History</h1>
       <ol>
        <li>Ooty, also called Udhagamandalam, is a famous hill station in the Nilgiri Hills of Tamil Nadu.</li>
      <li>it is often referred to as the “Queen of Hill Stations” because of its natural beauty and cool climate.</li>
      <li>Before the British arrival, Ooty was inhabited by the Toda tribes, who lived peacefully in the hills.</li>
      <li>In 1827, the British collector John Sullivan developed Ooty as a summer retreat.</li>
      <li>Sullivan built the first bungalow in Ooty, known as the “Stone House,” which still stands today.</li>
      <li>Ooty soon became a favorite summer resort for the British during colonial times.</li>
      <li>The Nilgiri Mountain Railway, built in the late 19th century, connected Ooty to Mettupalayam, and is now a UNESCO World Heritage site.</li>
      <li>The region is known for its tea plantations, introduced by the British, which still form a major part of Ooty’s charm.</li>
      <li>ts blend of colonial heritage and tribal culture makes it unique among Indian hill stations.</li>
      <li>Today, Ooty is one of the most visited tourist destinations in South India, known for its gardens, peaks, lakes, and pleasant weather year-round.</li>
    </ol>
    <img src="https://images.travelandleisureasia.com/wp-content/uploads/sites/7/2024/01/04194520/untitled-design-50.jpeg" alt="toy-train" style={{height:'400px',width:'100%'}}/>
  </div>
    
  )
}
export default About