import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';


function BackgImage(){
  const[bgimage,setbgimage]=useState("https://stastic.ui4free.com/public/images/figma-netflix-login-screen_1646476974_thumb.jpg");


  const ChangeCOlor=()=>{
    setbgimage("https://images.pexels.com/photos/14284971/pexels-photo-14284971.jpeg")
    console.log("What your doing");
  }
  const ChangeCOlor1=()=>{
    setbgimage("https://images.pexels.com/photos/842711/pexels-photo-842711.jpeg")
    console.log("Hello world");
  }
  const ChangeCOlor2=()=>{
    setbgimage("https://images.pexels.com/photos/20354072/pexels-photo-20354072.jpeg")
    console.log("Hello world");
  }


  return(
  <div  style={{backgroundImage:`url(${bgimage})`,height:'100vh',backgroundPosition:'center',color:'white',backgroundSize:'cover',}}>


    <h1>Hi I will Change the Background image using UseState</h1>
    <p>To evolve as a center of academic and research excellence in the area of computer science and Technology</p>
    <button className='spaceing' onClick={ChangeCOlor}>Color 1</button>
    <button className='spaceing' onClick={ChangeCOlor1}>Color 2</button>
    <button className='spaceing' onClick={ChangeCOlor2}>Color 3</button>


  </div>


   
  );
}
export default BackgImage;