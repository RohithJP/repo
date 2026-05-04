const express = require("express");
const { Pool } = require("pg");

const app = express();

const pool = new Pool({
  user: "postgres",
  host: "wrongdb",
  database: "testdb",
  password: "postgres",
  port: 5432,
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.send(`DB Time: ${result.rows[0].now}`);
  } catch (err) {
    res.send("DB ERROR: " + err.message);
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
