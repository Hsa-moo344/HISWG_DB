import React, { useState } from "react";
import axios from "axios";
import hiswgCss from "../css/hiswg.module.css";
import HISwgImage from "../Image/hiswg.jpg";

function Hiswgprofile() {
  const [photo, setPhoto] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Staff profile
  const [formProfile, setFormProfile] = useState({
    name: "",
    staff_id: "", // ✅ FIXED
    dateofbirth: "",
    gender: "",
    ethnicity: "",
    religion: "",
    placeofbirth: "",
    country: "",
    township: "",
    village: "",
    currentaddress: "",
    classification_id: "",
    classification_number: "",
    father_name: "",
    father_ethnicity: "",
    father_religion: "",
    mother_name: "",
    mother_ethnicity: "",
    mother_religion: "",
    applyed_department_and_job: "",
    applyed_date: "",
    employment_date: "",
    marital_status: "",
  });

  const educationLevels = [
    "Primary School",
    "Middle School",
    "High School",
    "Post-Ten",
    "Diploma (College)",
    "Bachelor (University)",
    "Master",
    "PhD",
    "Others",
  ];

  const [educationData, setEducationData] = useState(
    educationLevels.map((level) => ({
      education_level: level,
      institution: "",
      major: "",
      place: "",
      period: "",
      certificate: "",
    }))
  );

  const maritalRecords = ["Married", "Single", "Divorced"];

  const [workExperience, setWorkExperience] = useState([
    {
      main_responsibility: "",
      from_year: "",
      to_year: "",
      organization: "",
      place: "",
    },
  ]);

  const [trainingSection, setTrainingSection] = useState([
    { training_title: "", training_period: "", place: "", organizer: "" },
  ]);

  const [skills, setSkills] = useState({
    English: { Writing: "", Reading: "", Speaking: "" },
    Myanmar: { Writing: "", Reading: "", Speaking: "" },
    Thai: { Writing: "", Reading: "", Speaking: "" },
    Karen: { Writing: "", Reading: "", Speaking: "" },
    Other: { Writing: "", Reading: "", Speaking: "" },
  });

  const handleLanguageChange = (language, skill, level) => {
    setSkills((prev) => ({
      ...prev,
      [language]: { ...prev[language], [skill]: level },
    }));
  };
  const levels = ["Fluent", "Intermediate", "Basic"];

  const Computer_levels = ["Advance", "Intermediate", "Basic"];
  const [selectedLevels, setSelectedLevels] = useState({});

  const handleComputerChange = (skill, level) => {
    setSelectedLevels((prev) => ({
      ...prev,
      [skill]: level,
    }));
  };

  // ===== Photo Upload =====
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };

  // ===== Input Handlers =====
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setFormProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...educationData];
    updated[index][field] = value;
    setEducationData(updated);
  };

  const handleDependentChange = (index, e) => {
    const { name, value } = e.target;
    const updated = [...maritalRecords];
    updated[index][name] = value;
  };

  // ===== Work Experience =====
  const handleWorkExperienceChange = (index, field, value) => {
    const updated = [...workExperience];
    updated[index][field] = value;
    setWorkExperience(updated);
  };

  const addWorkExperience = () => {
    setWorkExperience([
      ...workExperience,
      {
        main_responsibility: "",
        from_year: "",
        to_year: "",
        organization: "",
        place: "",
      },
    ]);
  };

  const removeWorkExperience = (index) => {
    const updated = [...workExperience];
    updated.splice(index, 1);
    setWorkExperience(updated);
  };

  // ===== Training Period =====
  const handleTrainingPeriodChange = (index, field, value) => {
    const updated = [...trainingSection];
    updated[index][field] = value;
    setTrainingSection(updated);
  };

  const addTrainingPeriod = () => {
    setTrainingSection([
      ...trainingSection,
      { training_title: "", training_period: "", place: "", organizer: "" },
    ]);
  };

  const removeTrainingPeriod = (index) => {
    const updated = [...trainingSection];
    updated.splice(index, 1);
    setTrainingSection(updated);
  };

  // ===== Submit Form =====
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1️⃣ Save profile
      await axios.post("http://localhost:8000/api/hiswgprofile", formProfile);

      const staff_id = formProfile.staff_id; // ✅ SINGLE SOURCE

      // 2️⃣ Education
      for (const edu of educationData) {
        if (edu.institution.trim() !== "") {
          await axios.post("http://localhost:8000/api/educationprofile", {
            staff_id,
            ...edu,
          });
        }
      }

      // 3️⃣ Marital Status
      await axios.post("http://localhost:8000/api/maritalStatus", {
        staff_id,
        status_name: formProfile.marital_status,
      });

      // 4️⃣ Work Experience
      for (const work of workExperience) {
        await axios.post("http://localhost:8000/api/workExperience", {
          staff_id,
          ...work,
        });
      }

      // 5️⃣ Training
      for (const training of trainingSection) {
        await axios.post("http://localhost:8000/api/trainingPeriodSection", {
          staff_id,
          ...training,
        });
      }

      // 6️⃣ Language
      for (const language in skills) {
        for (const skill in skills[language]) {
          if (skills[language][skill]) {
            await axios.post("http://localhost:8000/api/languageSkill", {
              staff_id,
              language,
              skill,
              level: skills[language][skill],
            });
          }
        }
      }

      // 7️⃣ Computer
      for (const skill in selectedLevels) {
        await axios.post("http://localhost:8000/api/computerSkill", {
          staff_id,
          skill_name: skill,
          skill_level: selectedLevels[skill],
        });
      }

      alert("✅ All information saved successfully!");
    } catch (err) {
      console.error("SAVE ERROR:", err.response?.data || err.message);
      alert(
        "❌ Failed to save data:\n" +
          JSON.stringify(err.response?.data || err.message)
      );
    }
  };

  const handleEditUpdate = async () => {
    if (!formProfile.staff_id) {
      alert("❌ Staff ID is required for update.");
      return;
    }

    const staff_id = formProfile.staff_id;

    try {
      // 1️⃣ Update main profile
      await axios.put(
        `http://localhost:8000/api/hiswgprofile/${staff_id}`,
        formProfile
      );

      // 2️⃣ Update marital status
      await axios.put(`http://localhost:8000/api/maritalStatus/${staff_id}`, {
        status_name: formProfile.marital_status,
      });

      // 3️⃣ Replace education (simple approach)
      await axios.delete(
        `http://localhost:8000/api/educationprofile/${staff_id}`
      );

      for (const edu of educationData) {
        if (edu.institution.trim()) {
          await axios.post("http://localhost:8000/api/educationprofile", {
            staff_id,
            ...edu,
          });
        }
      }

      // 4️⃣ Replace work experience
      await axios.delete(
        `http://localhost:8000/api/workExperience/${staff_id}`
      );
      for (const work of workExperience) {
        await axios.post("http://localhost:8000/api/workExperience", {
          staff_id,
          ...work,
        });
      }

      // 5️⃣ Replace training
      await axios.delete(
        `http://localhost:8000/api/trainingPeriodSection/${staff_id}`
      );
      for (const training of trainingSection) {
        await axios.post("http://localhost:8000/api/trainingPeriodSection", {
          staff_id,
          ...training,
        });
      }

      // 6️⃣ Replace language
      await axios.delete(`http://localhost:8000/api/languageSkill/${staff_id}`);
      for (const language in skills) {
        for (const skill in skills[language]) {
          if (skills[language][skill]) {
            await axios.post("http://localhost:8000/api/languageSkill", {
              staff_id,
              language,
              skill,
              level: skills[language][skill],
            });
          }
        }
      }

      // 7️⃣ Replace computer skills
      await axios.delete(`http://localhost:8000/api/computerSkill/${staff_id}`);
      for (const skill in selectedLevels) {
        await axios.post("http://localhost:8000/api/computerSkill", {
          staff_id,
          skill_name: skill,
          skill_level: selectedLevels[skill],
        });
      }

      alert("✅ Information updated successfully!");
      setIsEditMode(false);
    } catch (err) {
      console.error("UPDATE ERROR:", err.response?.data || err.message);
      alert("❌ Update failed.");
    }
  };

  const handleDelete = async () => {
    if (!formProfile.staff_id) {
      alert("❌ Staff ID is required to delete.");
      return;
    }

    const staff_id = formProfile.staff_id;

    try {
      await axios.delete(
        `http://localhost:8000/api/educationprofile/${staff_id}`
      );
      await axios.delete(`http://localhost:8000/api/maritalStatus/${staff_id}`);
      await axios.delete(
        `http://localhost:8000/api/workExperience/${staff_id}`
      );
      await axios.delete(
        `http://localhost:8000/api/trainingPeriodSection/${staff_id}`
      );
      await axios.delete(`http://localhost:8000/api/languageSkill/${staff_id}`);
      await axios.delete(`http://localhost:8000/api/computerSkill/${staff_id}`);
      await axios.delete(`http://localhost:8000/api/hiswgprofile/${staff_id}`);

      alert("✅ Staff information deleted successfully.");

      setConfirmDelete(false);
      setFormProfile({
        name: "",
        staff_id: "",
        dateofbirth: "",
        gender: "",
        ethnicity: "",
        religion: "",
        placeofbirth: "",
        country: "",
        township: "",
        village: "",
        currentaddress: "",
        classification_id: "",
        classification_number: "",
        father_name: "",
        father_ethnicity: "",
        father_religion: "",
        mother_name: "",
        mother_ethnicity: "",
        mother_religion: "",
        applyed_department_and_job: "",
        applyed_date: "",
        employment_date: "",
        marital_status: "",
      });
    } catch (err) {
      console.error("DELETE ERROR:", err.response?.data || err.message);
      alert("❌ Delete failed.");
    }
  };

  return (
    <div className={hiswgCss.MainProfileDetail}>
      {/* ===== Header ===== */}
      <img src={HISwgImage} alt="HISWG Logo" className={hiswgCss.LogoHISWG} />

      {/* ===== Form ===== */}
      <div className={hiswgCss.formProfileDetail}>
        <h3>HISWG Staff Profile Form</h3>

        {/* Profile photo */}
        <div className={hiswgCss.profileHeader}>
          <div className={hiswgCss.profilePhotoSection}>
            <img
              src={photo || "https://via.placeholder.com/150"}
              alt="Staff Profile"
              className={hiswgCss.profilePhoto}
            />
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className={hiswgCss.photoInput}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className={hiswgCss.formContainer}>
          {/* ===== Personal Info ===== */}
          <div className={hiswgCss.personalContainer}>
            <h4>🧍‍♂️ Personal Information</h4>
            <label>
              Name:
              <input
                type="text"
                name="name"
                value={formProfile.name}
                onChange={handleProfileChange}
                required
              />
            </label>

            <label>
              Staff ID:
              <input
                type="text"
                name="staff_id" // ✅ FIXED
                value={formProfile.staff_id}
                onChange={handleProfileChange}
                required
              />
            </label>

            <label>
              Date of Birth:
              <input
                type="date"
                name="dateofbirth"
                value={formProfile.dateofbirth}
                onChange={handleProfileChange}
                required
              />
            </label>

            <label>
              Gender:
              <select
                name="gender"
                value={formProfile.gender}
                onChange={handleProfileChange}
                required
              >
                <option value="">Select Gender</option>
                {["Male", "Female", "Other"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Ethnicity:
              <select
                name="ethnicity"
                value={formProfile.ethnicity}
                onChange={handleProfileChange}
                required
              >
                <option value="">Select Ethnicity</option>
                {[
                  "Karen",
                  "Burmese",
                  "Kachin",
                  "Chin",
                  "Mon",
                  "Pa Long",
                  "Shan",
                  "Rakhain",
                  "Karenni",
                  "Pa O",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Religion:
              <select
                name="religion"
                value={formProfile.religion}
                onChange={handleProfileChange}
                required
              >
                <option value="">Select Religion</option>
                {["Buddhist", "Christian", "Muslim", "Other"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              Place of Birth:
              <input
                type="text"
                name="placeofbirth"
                value={formProfile.placeofbirth}
                onChange={handleProfileChange}
              />
            </label>

            <label>
              Country:
              <select
                name="country"
                value={formProfile.country}
                onChange={handleProfileChange}
                required
              >
                <option value="">Select Country</option>
                {["Thailand", "Myanmar", "Other"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Township:
              <input
                type="text"
                name="township"
                value={formProfile.township}
                onChange={handleProfileChange}
              />
            </label>

            <label>
              Village:
              <input
                type="text"
                name="village"
                value={formProfile.village}
                onChange={handleProfileChange}
              />
            </label>

            <label>
              Current Address:
              <input
                type="text"
                name="currentaddress"
                value={formProfile.currentaddress}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Classification ID:
              <input
                type="text"
                name="classification_id"
                value={formProfile.classification_id}
                onChange={handleProfileChange}
              />
            </label>

            <label>
              Classification Number:
              <input
                type="number"
                name="classification_number"
                value={formProfile.classification_number}
                onChange={handleProfileChange}
              />
            </label>

            <label>
              Father Name:
              <input
                type="text"
                name="father_name"
                value={formProfile.father_name}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Father Ethnicity:
              <select
                name="father_ethnicity"
                value={formProfile.father_ethnicity}
                onChange={handleProfileChange}
              >
                <option value="">Select Father Ethnicity</option>
                {[
                  "Karen",
                  "Burmese",
                  "Kachin",
                  "Chin",
                  "Mon",
                  "Pa Long",
                  "Shan",
                  "Rakhain",
                  "Karenni",
                  "Pa O",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Father Religion:
              <select
                name="father_religion"
                value={formProfile.father_religion}
                onChange={handleProfileChange}
              >
                <option value="">Select Father Religion</option>
                {["Buddhist", "Christian", "Muslim", "Other"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Mother Name:
              <input
                type="text"
                name="mother_name"
                value={formProfile.mother_name}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Mother Ethnicity:
              <select
                name="mother_ethnicity"
                value={formProfile.mother_ethnicity}
                onChange={handleProfileChange}
              >
                <option value="">Select Mother Ethnicity</option>
                {[
                  "Karen",
                  "Burmese",
                  "Kachin",
                  "Chin",
                  "Mon",
                  "Pa Long",
                  "Shan",
                  "Rakhain",
                  "Karenni",
                  "Pa O",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Mother Religion:
              <select
                name="mother_religion"
                value={formProfile.mother_religion}
                onChange={handleProfileChange}
              >
                <option value="">Select Mother Religion</option>
                {["Buddhist", "Christian", "Muslim", "Other"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            {/* Apply for the department and job, date and employment date */}

            <label>
              Post Applied department and job:
              <input
                type="text"
                name="applyed_department_and_job"
                value={formProfile.applyed_department_and_job}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Application Date:
              <input
                type="date"
                name="applyed_date"
                value={formProfile.applyed_date}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Employment Date:
              <input
                type="date"
                name="employment_date"
                value={formProfile.employment_date}
                onChange={handleProfileChange}
              />
            </label>
          </div>

          {/* ===== Education ===== */}
          <div className={hiswgCss.educationContainer}>
            <h4>🎓 Education Background</h4>
            {educationData.map((edu, index) => (
              <div key={index} className={hiswgCss.educationRow}>
                <strong>{edu.education_level}</strong>
                <label>
                  Education Level:
                  <select
                    value={edu.education_level}
                    onChange={(e) =>
                      handleEducationChange(
                        index,
                        "education_level",
                        e.target.value
                      )
                    }
                  >
                    <option value="">Choose Education Level</option>
                    {educationLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </label>

                <input
                  type="text"
                  placeholder="Institution"
                  value={edu.institution}
                  onChange={(e) =>
                    handleEducationChange(index, "institution", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Major"
                  value={edu.major}
                  onChange={(e) =>
                    handleEducationChange(index, "major", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Place"
                  value={edu.place}
                  onChange={(e) =>
                    handleEducationChange(index, "place", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Period (e.g., 2010-2015)"
                  value={edu.period}
                  onChange={(e) =>
                    handleEducationChange(index, "period", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Certificate"
                  value={edu.certificate}
                  onChange={(e) =>
                    handleEducationChange(index, "certificate", e.target.value)
                  }
                />
              </div>
            ))}
          </div>

          {/* ===== Marital Status ===== */}
          <h4>💍 Marital Status</h4>

          <table className={hiswgCss.statusTable}>
            <thead>
              <tr>
                <th>Select Marital Status</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {["Married", "Single", "Divorced"].map((status) => (
                <tr key={status}>
                  <td>{status}</td>
                  <td style={{ textAlign: "center" }}>
                    <input
                      type="radio"
                      name="marital_status"
                      value={status}
                      checked={formProfile.marital_status === status}
                      onChange={handleProfileChange}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ===== Work Experience Section ===== */}
          <h4>💼 Work Experience</h4>
          <table className={hiswgCss.workTable}>
            <thead>
              <tr>
                <th>No.</th>
                <th>Main Responsibility</th>
                <th>From Year</th>
                <th>To Year</th>
                <th>Organization</th>
                <th>Place</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {workExperience.map((work, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <input
                      type="text"
                      value={work.main_responsibility}
                      onChange={(e) =>
                        handleWorkExperienceChange(
                          index,
                          "main_responsibility",
                          e.target.value
                        )
                      }
                      placeholder="Enter responsibility"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={work.from_year}
                      onChange={(e) =>
                        handleWorkExperienceChange(
                          index,
                          "from_year",
                          e.target.value
                        )
                      }
                      placeholder="YYYY"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={work.to_year}
                      onChange={(e) =>
                        handleWorkExperienceChange(
                          index,
                          "to_year",
                          e.target.value
                        )
                      }
                      placeholder="YYYY"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={work.organization}
                      onChange={(e) =>
                        handleWorkExperienceChange(
                          index,
                          "organization",
                          e.target.value
                        )
                      }
                      placeholder="Organization"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={work.place}
                      onChange={(e) =>
                        handleWorkExperienceChange(
                          index,
                          "place",
                          e.target.value
                        )
                      }
                      placeholder="Place"
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => removeWorkExperience(index)}
                      className={hiswgCss.removeBtn}
                    >
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            type="button"
            onClick={addWorkExperience}
            className={hiswgCss.addBtn}
          >
            ➕ Add Work Experience
          </button>

          {/* ===== Training Period Section ===== */}
          <h4>💼 Training Period</h4>
          <table className={hiswgCss.workTable}>
            <thead>
              <tr>
                <th>No.</th>
                <th>Training Title</th>
                <th>Training Period</th>
                <th>Place</th>
                <th>Organizer</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {trainingSection.map((training, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <input
                      type="text"
                      value={training.training_title}
                      onChange={(e) =>
                        handleTrainingPeriodChange(
                          index,
                          "training_title",
                          e.target.value
                        )
                      }
                      placeholder="Training Title"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={training.training_period}
                      onChange={(e) =>
                        handleTrainingPeriodChange(
                          index,
                          "training_period",
                          e.target.value
                        )
                      }
                      placeholder="YYYY or Month-Year"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={training.place}
                      onChange={(e) =>
                        handleTrainingPeriodChange(
                          index,
                          "place",
                          e.target.value
                        )
                      }
                      placeholder="Place"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={training.organizer}
                      onChange={(e) =>
                        handleTrainingPeriodChange(
                          index,
                          "organizer",
                          e.target.value
                        )
                      }
                      placeholder="Organizer"
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => removeTrainingPeriod(index)}
                      className={hiswgCss.removeBtn}
                    >
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            type="button"
            onClick={addTrainingPeriod}
            className={hiswgCss.addBtn}
          >
            ➕ Add Training Period
          </button>

          {/* Language skills */}
          <h4>🌐 Language Proficiency</h4>
          <table className={hiswgCss.languageTable}>
            <thead>
              <tr>
                <th rowSpan="2">Language</th>
                <th colSpan="3">Writing</th>
                <th colSpan="3">Reading</th>
                <th colSpan="3">Speaking</th>
              </tr>
              <tr>
                {["Writing", "Reading", "Speaking"].map((skill) =>
                  levels.map((level) => (
                    <th key={`${skill}-${level}`}>{level}</th>
                  ))
                )}
              </tr>
            </thead>
            <tbody>
              {Object.keys(skills).map((language) => (
                <tr key={language}>
                  <td>{language}</td>
                  {["Writing", "Reading", "Speaking"].map((skill) =>
                    levels.map((level) => (
                      <td key={`${language}-${skill}-${level}`}>
                        <input
                          type="radio"
                          name={`${language}-${skill}`}
                          value={level}
                          checked={skills[language][skill] === level}
                          onChange={() =>
                            handleLanguageChange(language, skill, level)
                          }
                        />
                      </td>
                    ))
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {/* ===== Computer Skill Section ===== */}
          <h4>💻 Computer Skills</h4>
          <table className={hiswgCss.languageTable}>
            <thead>
              <tr>
                <th>Computer Skill</th>
                {Computer_levels.map((level) => (
                  <th key={level}>{level}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                "Microsoft Word",
                "Microsoft Excel",
                "PowerPoint",
                "Data Visualization",
                "Basic Maintenance (Install Windows, Printer)",
                "Photoshop",
                "Database (mysql, sql, mongoDB)",
                "Create Website (HTML, CSS, JavaScript)",
              ].map((skill) => (
                <tr key={skill}>
                  <td>{skill}</td>
                  {Computer_levels.map((level) => (
                    <td key={`${skill}-${level}`}>
                      <input
                        type="radio"
                        name={skill}
                        value={level}
                        checked={selectedLevels[skill] === level}
                        onChange={() => handleComputerChange(skill, level)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className={hiswgCss.AllBtn}>
            <div className={hiswgCss.AllBtn}>
              <button type="submit" className={hiswgCss.submitButton}>
                Submit All Information
              </button>

              <button
                type="button"
                className={hiswgCss.editButton}
                onClick={handleEditUpdate}
              >
                Edit / Update Information
              </button>

              {!confirmDelete ? (
                <button
                  type="button"
                  className={hiswgCss.deleteButton}
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete Information
                </button>
              ) : (
                <button
                  type="button"
                  className={hiswgCss.finalDeleteButton}
                  onClick={handleDelete}
                >
                  Confirm Delete
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Hiswgprofile;
