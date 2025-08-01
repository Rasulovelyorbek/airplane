import React from "react";

const Card2 = ({ icon, title, description }) => {
  return (
    <div className="luxury" >
      <div className="mt-5 d-flex align-items-center flex-column ">
        <img className="img-fluid" src={icon} alt="" />
        <h3  className="text-center">{title}</h3>
        <p className="text-center">{description}</p>
      </div>
    </div>
  );
};

export default Card2;
