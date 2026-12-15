"use strict";
const User = require("./users");

async function init() {
  await User.sync();
}

init();

module.exports = {
  User,
};
