import React from "react";
import Banner from "../Banner/Banner";
import HowItWorks from "../HowItWork/HowItWork";
import Services from "../Services/Services";
import Brand from "../Brand/Brand";
import Reviews from "../Reviews/Reviews";


const rewiewPromise = fetch("/reviews.json")
.then((res) => res.json())

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <HowItWorks></HowItWorks>
      <Services></Services>
      <Brand></Brand>
      <Reviews rewiewPromise={rewiewPromise}></Reviews>
    </div>
  );
};

export default Home;
