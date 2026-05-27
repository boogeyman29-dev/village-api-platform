const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "villageapi",
  password: "postgres",
  port: 5432,
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Village API Running 🚀",
  });
});

app.get("/villages", async (req, res) => {
  try {
    const result = await pool.query(`
     SELECT *
FROM raw_villages
WHERE village_code != '0'
LIMIT 100
    `);

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching villages",
    });
  }
});

const PORT = 3000;

app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  if (
    email === "admin@gmail.com" &&
    password === "123456"
  ) {

    return res.json({
      success: true,
      token: "sample_token",
    });
  }

  res.status(401).json({
    success: false,
    message: "Invalid credentials",
  });

});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    const result = await pool.query(
      `
      SELECT *
      FROM raw_villages
      WHERE village_code != '0'
      AND village_name ILIKE $1
      LIMIT 20
      `,
      [`%${query}%`]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Search failed",
    });
  }
});
app.get("/states", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT state_name
      FROM raw_villages
      ORDER BY state_name
    `);

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching states",
    });
  }
});
app.get("/districts", async (req, res) => {
  try {
    const state = req.query.state;

    const result = await pool.query(
      `
      SELECT DISTINCT district_name
      FROM raw_villages
      WHERE state_name = $1
      AND district_code != '0'
      ORDER BY district_name
      `,
      [state]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching districts",
    });
  }
});
app.get("/subdistricts", async (req, res) => {
  try {
    const district = req.query.district;

    const result = await pool.query(
      `
      SELECT DISTINCT subdistrict_name
      FROM raw_villages
      WHERE district_name = $1
      AND subdistrict_code != '0'
      ORDER BY subdistrict_name
      `,
      [district]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching subdistricts",
    });
  }
});
app.get("/villages-by-subdistrict", async (req, res) => {
  try {
    const subdistrict = req.query.subdistrict;

    const result = await pool.query(
      `
      SELECT village_name, village_code
      FROM raw_villages
      WHERE subdistrict_name = $1
      AND village_code != '0'
      ORDER BY village_name
      LIMIT 500
      `,
      [subdistrict]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching villages",
    });
  }
});