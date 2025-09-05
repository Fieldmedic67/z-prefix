const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;
const knex = require("knex")(require("./knexfile.js")["development"]);

app.use(cors());
app.use(express.json());
app.use("/Auth", require("./Auth"));

app.get("/", (req, res) => {
  res.status(404).json({ message: "API is up. Try /inventory" });
});
//full list of inventory
app.get("/inventory", (req, res) => {
  knex("items")
    .select("*")
    .then((data) => res.status(200).json(data))
    .catch((err) =>
      res.status(404).json({
        message:
          "The data you are looking for could not be found. Please try again",
      })
    );
});
//list inventory for a specific user
app.get("/inventory/managers/:managerId", (req, res) => {
  knex("items")
    .select("*")
    .where("managerId", "=", `${req.params.managerId}`)
    .then((data) => res.status(200).json(data))
    .catch((err) =>
      res.status(404).json({
        message:
          "The data you are looking for could not be found. Please try again",
      })
    );
});

//specific item
app.get("/inventory/items/:item_name", (req, res) => {
  knex("items")
    .select("*")
    .where("item_name", "=", `${req.params.item_name}`)
    .first()
    .then((data) => res.status(200).json(data))
    .catch((err) =>
      res.status(404).json({
        message:
          "The data you are looking for could not be found. Please try again",
      })
    );
});

app.post("/inventory", (req, res) => {
  const { managerId, item_name, description, type, quantity } = req.body || {};

  if (!managerId || !item_name) {
    return res
      .status(400)
      .json({ message: "managerId and item_name are required" });
  }

  knex("items")
    .insert({
      managerId: Number(managerId),
      item_name,
      description: description || "",
      type: type || null,
      quantity: quantity == null ? 0 : Number(quantity),
    })
    .returning("*")
    .then(([res]) => res.status(201).json(res));
});

app.listen(PORT, () => {
  console.log(`The server is running at http://localhost:${PORT}`);
});
