import React from "react";
import ReactDOM from 'react-dom/client'
import { useParams } from "react-router-dom";

function Courses(){

  const {id}= useParams()
  return(
   <div>
    <h1> History of Ooty – From Udhagamandalam to the British Era</h1>
    <ol>
        <li>The old name of Ooty is Udhagamandalam, also called Wotokymund by the British</li>
      <li>Originally, Ooty was home to the Toda tribes, who lived in small huts called “munds”</li>
      <li>In 1823, John Sullivan, a British collector of Coimbatore, visited and realized Ooty’s potential as a hill station</li>
      <li>He built the first European-style house in Ooty, the “Stone House,” which still exists as a heritage building</li>
      <li>The British turned Ooty into their summer capital of the Madras Presidency due to its cool climate</li>
      <li>To make travel easier, they planned the Nilgiri Mountain Railway in the mid-1800s</li>
      <li>Construction started in 1891 and was a massive challenge due to steep hills, dense forests, and rocky terrain.</li>
      <li>The railway was built with rack-and-pinion technology, allowing trains to climb sharp slopes safely.</li>
      <li>In 1908, the Nilgiri Mountain Railway was completed, connecting Mettupalayam to Ooty, becoming an engineering marvel.</li>
      <li>Today, the railway is a UNESCO World Heritage site and one of Ooty’s biggest attractions, showcasing the British legacy</li>
    </ol>
    <img style={{width:'100%',height:'500px'}}src="https://nilgiridiscoverycentre.com/wp-content/uploads/2021/11/britsh-raj-920x425.jpg" alt="about"/>
   </div>
  )
}
export default Courses