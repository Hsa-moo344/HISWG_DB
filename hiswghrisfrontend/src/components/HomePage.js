import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import hiswgCss from "../css/hiswg.module.css";

function HomePage() {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(""); // "" | "central" | "field"

  useEffect(() => {
    const token = localStorage.getItem("token"); // <-- check token, not username
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div>
      <div className={hiswgCss.centralMain}>
        {/* Central HISWG Pages */}
        <div className={hiswgCss.Dropdown}>
          <button
            className={hiswgCss.dropbtl}
            onClick={() =>
              setOpenDropdown(openDropdown === "central" ? "" : "central")
            }
          >
            Central HISWG Pages ▼
          </button>

          <div
            className={`${hiswgCss.BtlContent} ${
              openDropdown === "central" ? hiswgCss.show : ""
            }`}
          >
            <div className={hiswgCss.navBtl}>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/hiswgprofile")}
              >
                HISWG Staff Profile Entry Form
              </button>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/staffformedit")}
              >
                HISWG Staff Profile Edit Form
              </button>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/payroll")}
              >
                HISWG Staff Payroll
              </button>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/add-staff")}
              >
                + Add Staff Form
              </button>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/staffcontact")}
              >
                Staff Contact Data Entry Form
              </button>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/staffdatabase")}
              >
                Staff Profile Data Entry Form
              </button>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/profile")}
              >
                Staff Profile Form
              </button>
              <button
                className={hiswgCss.addButton}
                onClick={() => navigate("/fundraising")}
              >
                Fundraising Form
              </button>
            </div>
          </div>
        </div>

        {/* Field HISWG Pages */}
        <div className={hiswgCss.Dropdown2}>
          <button
            className={hiswgCss.dropbt2}
            onClick={() =>
              setOpenDropdown(openDropdown === "field" ? "" : "field")
            }
          >
            Field HISWG Pages ▼
          </button>

          <div
            className={`${hiswgCss.BtlContentField} ${
              openDropdown === "field" ? hiswgCss.show : ""
            }`}
          >
            <div className={hiswgCss.navBt2}>
              <button
                className={hiswgCss.addButton2}
                onClick={() => navigate("/attendance")}
              >
                HISWG Staff Profile Entry Form
              </button>
              <button
                className={hiswgCss.addButton2}
                onClick={() => navigate("/individual")}
              >
                HISWG Staff Contact Form
              </button>
              <button
                className={hiswgCss.addButton2}
                onClick={() => navigate("/payroll")}
              >
                HISWG Staff Payroll
              </button>
              <button
                className={hiswgCss.addButton2}
                onClick={() => navigate("/add-staff")}
              >
                + Add Staff Form
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 style={{ textAlign: "center" }}>HISWG mission</h3>
        <p>
          At the Health Information System Working Group (HISWG), we are
          committed to strengthening health information systems among Ethnic
          Health Organizations (EHOs) and partners across Burma (Myanmar) to
          ensure evidence-based, equitable, and quality healthcare for all
          communities. We achieve this mission through a three-pronged approach:
        </p>
        <br />
        <h3 style={{ textAlign: "center" }}>HISWG Objective</h3>
        <ul>
          <li>
            To raise awareness about the health situation of people in the
            eastern border region to the international community, donors, and
            aid/development organizations.
          </li>
          <li>
            To share health information from the international community with
            the people and health organizations working along the border area.
          </li>
          <li>
            To collect and analyze health information data to improve current
            health care services.
          </li>
          <li>
            To improve the skills of organization data staff regarding the
            health information system.
          </li>
          <li>
            To coordinate the health information systems of respective health
            organizations.
          </li>
        </ul>
        <br />
      </div>
    </div>
  );
}

export default HomePage;
