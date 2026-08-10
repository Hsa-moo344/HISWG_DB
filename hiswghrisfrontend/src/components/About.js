import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import hiswgCss from "../css/hiswg.module.css";

const About = () => {
  return (
    <div>
      <div className={hiswgCss.AboutMain}>
        <h1>Contact HISWG Page</h1>

        <div className={hiswgCss.BtnContainer}>
          <h4 style={{ color: "blue" }}> Contact Us</h4>
        </div>
      </div>
    </div>
  );
};

export default About;
