import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom"; 

function Root(){
  return (
    <div className="bg-pink-100">
      <Header />
      <div className="min-h-screen mx-32">
        <Outlet /> 
      </div>
      <Footer />
    </div>
  );
}

export default Root;
