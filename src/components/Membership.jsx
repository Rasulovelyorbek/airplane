import React from "react";
import "./Membership.css";
import MembershipCard from "./MembershipCard";

const plans = [
  {
    title: "Popular",
    price: 250,
    features: [
      "One-time initiation fee $0",
      "Deposit $50k",
      "Pricing / rates Dynamic",
      "Priority fleet access Yes",
      "Guaranteed fleet access No",
    ],
  },
  {
    title: "Business",
    price: 480,
    features: [
      "One-time initiation fee $0",
      "Deposit $50k",
      "Pricing / rates Dynamic",
      "Priority fleet access Yes",
      "Guaranteed fleet access No",
    ],
  },
  {
    title: "Elite",
    price: 680,
    features: [
      "One-time initiation fee $0",
      "Deposit $50k",
      "Pricing / rates Dynamic",
      "Priority fleet access Yes",
      "Guaranteed fleet access Yes",
    ],
  },
];

const Membership = ({ item }) => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-3">Enjoy our membership</h2>
      <div className="row  justify-content-lg-between justify-content-center ">
        {plans.map((item) => (
          <MembershipCard
            key={item.title}
            title={item.title}
            price={item.price}
            features={item.features}
          />
        ))}
      </div>
    </div>
  );
};

export default Membership;
