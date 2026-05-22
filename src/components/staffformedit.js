import hiswgCss from "../css/hiswg.module.css";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StaffList() {
  const [staffData, setStaffData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get("/hiswgprofile");
      setStaffData(res.data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/staff/edit/${id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`/hiswgprofile/${id}`);
      fetchData();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <table className={hiswgCss.staffTable}>
      <thead>
        <tr>
          <th>No</th>
          <th>Staff ID</th>
          <th>Date of Birth</th>
          <th>Gender</th>
          <th>Ethnicity</th>
          <th>Religion</th>
          <th>Place of Birth</th>
          <th>Country</th>
          <th>Township</th>
          <th>Village</th>
          <th>Current Address</th>
          <th>Classification ID</th>
          <th>Classification Number</th>
          <th>Father Name</th>
          <th>Father Ethnicity</th>
          <th>Father Religion</th>
          <th>Mother Name</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {staffData.map((staff, index) => (
          <tr key={staff.id}>
            <td>{index + 1}</td>
            <td>{staff.staff_ID}</td>
            <td>{staff.dateofbirth}</td>
            <td>{staff.gender}</td>
            <td>{staff.ethnicity}</td>
            <td>{staff.religion}</td>
            <td>{staff.placeofbirth}</td>
            <td>{staff.country}</td>
            <td>{staff.township}</td>
            <td>{staff.village}</td>
            <td>{staff.currentaddress}</td>
            <td>{staff.classification_id}</td>
            <td>{staff.classification_number}</td>
            <td>{staff.father_name}</td>
            <td>{staff.father_ethnicity}</td>
            <td>{staff.father_religion}</td>
            <td>{staff.mother_name}</td>

            {/* ✅ ACTION BUTTONS */}
            <td>
              <button
                type="button"
                className={hiswgCss.editBtn}
                onClick={() => handleEdit(staff.id)}
              >
                ✏ Edit
              </button>

              <button
                type="button"
                className={hiswgCss.deleteBtn}
                onClick={() => handleDelete(staff.id)}
              >
                🗑 Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
