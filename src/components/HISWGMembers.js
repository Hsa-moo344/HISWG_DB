import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import hiswgCss from "../css/hiswg.module.css";

const Hiswgmembers = () => {
  return (
    <div>
      <div className={hiswgCss.AboutMain}>
        <h1> HISWG Member Page</h1>

        <div className={hiswgCss.BtnContainer}>
          <h4 style={{ color: "blue" }}> HISWG memeber organization</h4>
        </div>
      </div>
    </div>
  );
};

export default Hiswgmembers;
