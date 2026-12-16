const { DataTypes, Model } = require("sequelize");
const dbConnect = require("../dbConnect");

class Watchlist extends Model {}

Watchlist.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    itemId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize: dbConnect.Sequelize,
    modelName: "watchlists",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        unique: true,
        fields: ["userId", "itemId"],
      },
    ],
  },
);

module.exports = Watchlist;
