import React from "react";
import Card3 from "./Card3";

const avanti = [
  {
    image: "./img/samalyot1.png",
    title: "Piaggio P.180 Avanti",
  },
  {
    image: "./img/samalyot2.png",
    title: "Pilatus PC-12",
  },
  {
    image: "./img/samalyot3.png",
    title: "piper pa27 aztec",
  },
  {
    image: "./img/samalyot4.png",
    title: "Beech BE100 King Air",
  },
];

const Charters = () => {
  return (
    <div>
      <div className="container mt-5">
        <h3 className="text-center fw-bold mb-3">Luxury Charters</h3>
        <div className="row">
          {avanti.map((item) => (
              <Card3 key={item.title} title={item.title} image={item.image} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Charters;
