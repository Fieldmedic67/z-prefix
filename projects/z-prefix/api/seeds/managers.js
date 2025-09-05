/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("managers").del();
  await knex("managers").insert([
    {
      first_name: "Chadwick",
      last_name: "Boseman",
      username: "blackpanther",
      password: "WakandaForever",
    },
    {
      first_name: "Daniel",
      last_name: "Fenton",
      username: "dannyphantom",
      password: "GoingGhost",
    },
    {
      first_name: "Reymond",
      last_name: "Holt",
      username: "velvetthunder",
      password: "Vindication",
    },
  ]);
};
