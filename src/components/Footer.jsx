import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="container  d-flex align-items-center flex-column justify-content-between">
        <img src="./img/logo2.png" alt="" />
        <hr />
       <ul className="navbar-nav flex-row gap-4" >
         <li className="nav-item">
           <a href="" className="nav-link">
             SERVICES
           </a>
         </li>
         <li className="nav-item">
           <a href="" className="nav-link">
             NEWS
           </a>
         </li>
         <li className="nav-item">
           <a href="" className="nav-link">
             ABOUT US
           </a>
         </li>
         <li className="nav-item">
           <a href="" className="nav-link">
             CONTACT
           </a>
         </li>
       </ul >

        <div className="">
          <p>© 2021 Air. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};

export default Footer;
