"use strict";
const User = require("./users");

async function init() {
  await User.sync();
  // also sync any extra models here
}

// Sequelize will auto-generate foreign key column names based on the table names
Post.belongsTo(User);
User.hasMany(Post);

init();

module.exports = {
  User,
};
