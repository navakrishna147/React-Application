import React from "react";
import ReactDOM from 'react-dom/client'

function CollegeLocation(){
  const college=()=>{
    const url="https://www.google.com/maps/dir/16.8600635,81.4938763/K+L+UNIVERSITY,+Vaddeswaram,+Andhra+Pradesh/@16.651199,80.727751,10z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x3a35f0a2a073957d:0xe79d66babc83e470!2m2!1d80.6222849!2d16.4415213?entry=ttu&g_ep=EgoyMDI1MDkxNy4wIKXMDSoASAFQAw%3D%3D" ;
    window.open(url,'_black')
  }
  return(
    <button onClick={college}>College Location</button>
  )
}
export default CollegeLocation;