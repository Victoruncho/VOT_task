const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.get("/notes", async (req, res) => {
  const result = await pool.query("SELECT * FROM notes");
  res.json(result.rows);
});

app.post("/notes", async (req, res) => {
  const { content } = req.body;
  await pool.query("INSERT INTO notes (content) VALUES ($1)", [content]);
  res.sendStatus(201);
});

app.listen(3000, () => console.log("Backend running on port 3000"));
