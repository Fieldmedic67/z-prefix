// api/Auth.js
const express = require("express");
const router = express.Router();
const knex = require("knex")(
  require("./knexfile")[process.env.NODE_ENV || "development"]
);

// POST /auth/register  (stores password as plain text)
router.post("/register", async (req, res) => {
  try {
    const { first_name, last_name, username, password } = req.body || {};
    if (!first_name || !last_name || !username || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const existing = await knex("managers").where({ username }).first();
    if (existing)
      return res.status(409).json({ message: "Username already taken" });

    const [row] = await knex("managers")
      .insert({ first_name, last_name, username, password }) //plain text intention to use bcrypt but it wasnt working properly.
      .returning(["managerId", "username"]);

    res.status(201).json({ managerId: row.managerId, username: row.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed" });
  }
});

// POST /auth/login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password)
      return res.status(400).json({ message: "Missing credentials" });

    const user = await knex("managers").where({ username }).first();
    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    res.json({ managerId: user.managerId, username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
});

module.exports = router;
