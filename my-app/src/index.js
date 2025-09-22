import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import BackgImage from './Components/BGImage'
import Home from "./Components/Home";
import About from "./Components/About";
import Courses from "./Components/Courses";
import Contact from "./Components/Contact";
import First from "./Components/First";
import Second from "./Components/Second";
import Three from "./Components/Three";
import BGImage from "./Components/BGImage";
import HomeLocationButton from "./Components/HomeLocation";
import './App.css';

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="//BGImage" element={<BackgImage/>}/>
      <Route path="/second" element={<Second />} />
      <Route path="/three" element={<Three />} />
       <Route path="/homelocation" element={<HomeLocationButton />} />
    </Routes>
  </BrowserRouter>
);
