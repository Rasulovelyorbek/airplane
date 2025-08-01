import React from "react";

const MembershipCard = ({ title, price }) => {
  return (
    <div className="col-lg-3 col-md-6 d-flex flex-column ">
     <div className="our">
       <h3>{title}</h3>
       <p>✅ What You’ll Get</p>
       <p>✅ One-time initiation fee $0</p>
       <p>✅ Deposit $50k</p>
       <p>✅ Pricing / rates  Dynamic</p>
       <p>✅ Priority fleet access Yes</p>
       <p>✅ Guaranteed fleet access No</p>
       <span className="fw-bold">{price} <span>/month</span> </span>
       <br />
       <button className="btn btn-info px-5">Choose</button>
     </div>
    </div>
  );
};

export default MembershipCard;
