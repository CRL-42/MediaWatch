"use strict";
const User = require("./users");
const Item = require("./items");
const Watchlist = require("./watchlists");

User.hasMany(Watchlist, {
  foreignKey: "userId",
  onDelete: "SET NULL",
});
Watchlist.belongsTo(User, {
  foreignKey: "userId",
});

Item.hasMany(Watchlist, {
  foreignKey: "itemId",
  onDelete: "CASCADE",
});
Watchlist.belongsTo(Item, {
  as: "item",
  foreignKey: "itemId",
});

async function init() {
  await User.sync();
  await Item.sync({ alter: true });
  await Watchlist.sync({ alter: true });
}

init();

module.exports = {
  User,
  Item,
  Watchlist,
};
