import React from "react";
import ReactDOM from 'react-dom/client'
import '../App.css'

function HomeLocationButton() {
  const openMapLocation = () => {
    const url = "https://www.google.com/maps/dir/16.8600635,81.4938763/Ooty,+Tamil+Nadu/@14.0747848,76.3987364,7z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x3ba8bd84b5f3d78d:0x179bdb14c93e3f42!2m2!1d76.6950324!2d11.4102038?entry=ttu&g_ep=EgoyMDI1MDkxNy4wIKXMDSoASAFQAw%3D%3D";
    window.open(url, '_blank'); 
  };

  return (
    <div style={{backgroundColor:'#000080',height:'800px',width:'100%'}}>
      <button style={{marginTop:'10px',marginLeft:'49%'}}onClick={openMapLocation}>
      Open    Ooty Location
    </button>
    </div>
  );
}

export default HomeLocationButton;

