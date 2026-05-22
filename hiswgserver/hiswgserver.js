const express = require("express");
const cors = require("cors");
const mysql = require("mysql");

// MySQL connection pool
const pool = mysql.createPool({
  connectionLimit: 10,
  host: "localhost",
  user: "hiswg",
  password: "123456789", // change if necessary
  database: "hiswg_db",
});

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Test MySQL connection
pool.getConnection((err, connection) => {
  if (err) console.error("MySQL connection failed:", err.message);
  else {
    console.log("Connected to MySQL database!");
    connection.release();
  }
});

// Login endpoint
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const query = "SELECT * FROM tbl_hiswguser WHERE email = ? AND password = ?";

  pool.query(query, [email, password], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (results.length > 0) {
      const user = results[0];
      res.json({
        message: "Login successful",
        role: user.role,
        userId: user.id,
        token: "dummy_token", // For now
      });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });
});

// Get all users (optional)
app.get("/users", (req, res) => {
  pool.query("SELECT id, email, role FROM tbl_hiswguser", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// HISWG personnel data endpoint
// ===== HISWG PERSONAL PROFILE =====
app.post("/api/hiswgprofile", (req, res) => {
  const data = req.body;

  const sql = `
    INSERT INTO tbl_hiswg_personal (
      name, staff_id, dateofbirth, gender, ethnicity, religion,
      placeofbirth, country, township, village, currentaddress,
      classification_id, classification_number,
      father_name, father_ethnicity, father_religion,
      mother_name, mother_ethnicity, mother_religion,
      applyed_department_and_job, applyed_date, employment_date
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.name,
    data.staff_id,
    data.dateofbirth,
    data.gender,
    data.ethnicity,
    data.religion,
    data.placeofbirth,
    data.country,
    data.township,
    data.village,
    data.currentaddress,
    data.classification_id,
    data.classification_number,
    data.father_name,
    data.father_ethnicity,
    data.father_religion,
    data.mother_name,
    data.mother_ethnicity,
    data.mother_religion,
    data.applyed_department_and_job,
    data.applyed_date,
    data.employment_date,
  ];

  pool.query(sql, values, (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Insert failed" });
    }
    res.json({ message: "HISWG staff personal data saved successfully" });
  });
});
app.get("/api/hiswgprofile", (req, res) => {
  pool.query("SELECT * FROM tbl_hiswg_personal", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.put("/api/hiswgprofile/:id", (req, res) => {
  const { id } = req.params;
  const data = req.body;

  const sql = `
    UPDATE tbl_hiswg_personal SET
      name = ?,
      gender = ?,
      currentaddress = ?,
      applyed_department_and_job = ?,
      employment_date = ?
    WHERE id = ?
  `;

  pool.query(
    sql,
    [
      data.name,
      data.gender,
      data.currentaddress,
      data.applyed_department_and_job,
      data.employment_date,
      id,
    ],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Update failed" });
      }
      res.json({ message: "Profile updated successfully" });
    }
  );
});

app.post("/api/educationprofile", (req, res) => {
  const {
    staff_id,
    education_level,
    institution,
    major,
    place,
    period,
    certificate,
  } = req.body;

  if (!staff_id) {
    return res.status(400).json({ message: "staff_id is required" });
  }

  const sql = `
    INSERT INTO tbl_staff_education
    (staff_id, education_level, institution, major, place, period, certificate)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  pool.query(
    sql,
    [
      staff_id,
      education_level,
      institution,
      major || null,
      place || null,
      period || null,
      certificate || null,
    ],
    (err) => {
      if (err) return res.status(500).json({ message: "Insert failed" });
      res.json({ message: "Education saved" });
    }
  );
});

app.post("/api/maritalStatus", (req, res) => {
  const { staff_id, status_name } = req.body;

  if (!staff_id || !status_name) {
    return res
      .status(400)
      .json({ message: "staff_id and status_name are required" });
  }

  const sql = `
    INSERT INTO tbl_marital_status (staff_id, status_name)
    VALUES (?, ?)
    ON DUPLICATE KEY UPDATE
      status_name = VALUES(status_name)
  `;

  pool.query(sql, [staff_id, status_name], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to save marital status" });
    }
    res.json({ message: "Marital status saved successfully" });
  });
});

app.post("/api/workExperience", (req, res) => {
  const {
    staff_id,
    main_responsibility,
    from_year,
    to_year,
    organization,
    place,
  } = req.body;

  const sql = `
    INSERT INTO tbl_staff_work_experience
    (staff_id, main_responsibility, from_year, to_year, organization, place)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  pool.query(
    sql,
    [
      staff_id,
      main_responsibility,
      from_year,
      to_year || null,
      organization,
      place,
    ],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Work experience saved" });
    }
  );
});

app.post("/api/trainingPeriodSection", (req, res) => {
  const { staff_id, training_title, training_period, place, organizer } =
    req.body;

  const sql = `
    INSERT INTO tbl_staff_training
    (staff_id, training_title, training_period, place, organizer)
    VALUES (?, ?, ?, ?, ?)
  `;

  pool.query(
    sql,
    [staff_id, training_title, training_period, place, organizer],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Training saved" });
    }
  );
});
app.post("/api/languageSkill", (req, res) => {
  const { staff_id, language, writing_level, reading_level, speaking_level } =
    req.body;

  const sql = `
    INSERT INTO tbl_staff_language_skill
    (staff_id, language, writing_level, reading_level, speaking_level)
    VALUES (?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      writing_level = VALUES(writing_level),
      reading_level = VALUES(reading_level),
      speaking_level = VALUES(speaking_level)
  `;

  pool.query(
    sql,
    [
      staff_id,
      language,
      writing_level || null,
      reading_level || null,
      speaking_level || null,
    ],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Language skill saved" });
    }
  );
});

app.post("/api/computerSkill", (req, res) => {
  const { staff_id, skill_name, skill_level } = req.body;

  if (!staff_id || !skill_name || !skill_level) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO tbl_staff_computer_skill (staff_id, skill_name, skill_level)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE
      skill_level = VALUES(skill_level)
  `;

  pool.query(sql, [staff_id, skill_name, skill_level], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to save computer skill" });
    }
    res.json({ message: "Computer skill saved successfully" });
  });
});

// Start server
const PORT = 8000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
