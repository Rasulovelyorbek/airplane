import React from "react";
import Card2 from "./Card2";
import "./Private.css";

const features = [
  {
    title: "Luxury And Comfort",
    description:
      "It is a long established fact that a reader will be distracted by the readable",
    icon: "./img/comfort.png", // kreslo
  },
  {
    title: "SAFETY AND SECURITY",
    description:
      "It is a long established fact that a reader will be distracted by the readable",
    icon: "./img/vaqt.png", // xavfsizlik
  },
  {
    title: "Personal schedule & booking",
    description:
      "It is a long established fact that a reader will be distracted by the readable",
    icon: "./img/xafvsizlik.png", // calendar
  },
  {
    title: "EXPERIENCED CREW",
    description:
      "It is a long established fact that a reader will be distracted by the readable",
    icon: "./img/captain.png", // pilot
  },
];

const Private = () => {
  return (
    <div className="container">
      <h3 className="text-center fw-bold">Private Jet for Business & Leisure Purposes</h3>
      <div className="row align-items-center justify-content-center">
        <div className="col-lg-4 col-12 ">
           <Card2 {...features[0]} />
           <Card2 {...features[1]} />
        </div>
        <div className="col-lg-4 col-10 d-flex justify-content-center">
          <img className="img-fluid" src="./img/plane.png" alt="" />
        </div>
        <div className="col-lg-4 col-12 ">
          <Card2 {...features[2]} />
          <Card2 {...features[3]} />
        </div>
      </div>
    </div>
  );
};

export default Private;
