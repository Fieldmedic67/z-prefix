/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("items").del();
  await knex("items").insert([
    {
      managerId: "1",
      item_name: "cheese-puffs",
      description: "Puffy snack make of corn with cheese flavoring",
      type: "food",
      quantity: "105",
    },
    {
      managerId: "3",
      item_name: "monopoly",
      description:
        "Square board game in which players try to dominate the other players via capitalism",
      type: "games",
      quantity: "7",
    },
    {
      managerId: "1",
      item_name: "klondike-bar",
      description:
        "Vanilla IceCream with a chocolate shell, features a polar bear on the logo",
      type: "food",
      quantity: "23",
    },
  ]);
};
