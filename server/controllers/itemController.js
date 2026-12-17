"use strict";
const Models = require('../models');
const { Op } = require('sequelize');

// Formating data from TMDB to be added to mediawatch database.
const mapTmdbItems = (item) => ({
  ext_id: item.ext_id ?? item.id,
  media_type: item.media_type,
  title: item.title || item.name || "Untitled",
  release_date:
    item.release_date || item.first_air_date || null,
  overview: item.overview || "",
  vote_average: item.vote_average ?? 0,
  poster_path: item.poster_path ?? null,
});

const getItems = (req, res) => {
    Models.Item.findAll({})
      .then((data) => {
        res.status(200).send({result: 200, data: data})
      })
      .catch((err) => {
        console.log(err);
        res.status(500).send({result: 500, error: err.message});
      });
};

// Search mySQL database content matching the query.
const searchItems = (req, res) => {
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

  if (!query) {
    return res.status(400).send({
      result: 400,
      error: "q is required",
    });
  }

  Models.Item.findAll({
    where: {
      title: {
        [Op.like]: `%${query}%`,
      },
      poster_path: {
        [Op.ne]: null,
      },
    },
    order: [["title", "ASC"]],
  })
    .then((data) => {
      res.status(200).send({ result: 200, data });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({ result: 500, error: err.message });
    });
};

// Checks mySQL database and adds item if match not found.
const createItem = (req, res) => {
  const itemToSave = mapTmdbItems(req.body);

  Models.Item.findOrCreate({
    where: {
      ext_id: itemToSave.ext_id,
      media_type: itemToSave.media_type,
    },
    defaults: itemToSave,
  })
  .then(async ([item]) => {
    const userId = req.body.userId || null;
    const existing = await Models.Watchlist.findOne({
      where: {
        itemId: item.id,
        userId,
      },
    });

    if (!existing) {
      await Models.Watchlist.create({
        itemId: item.id,
        userId,
      });
    }

    res.status(201).send({result: 201, data: item});
  })
  .catch((err) => {
    console.log(err);
    res.status(500).send({result: 500, error: err.message});
  });
};

const getItemById = (req, res) => {
  Models.Item.findByPk(req.params.id)
    .then((data) => {
      if (!data) {
        return res.status(404).send({ result: 404, error: "item not found" });
      }
      res.status(200).send({ result: 200, data: data });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({ result: 500, error: err.message });
    });
};

const updateItem = (req, res) => {
  Models.Item.update(req.body, {where: {id: req.params.id}, returning: true})
  .then(data => {
    res.status(200).send({result: 200, data: data});
  }).catch((err) => {
    console.log(err);
    res.status(500).send({result: 500, error: err.message});
  });
};

const deleteItem = (req, res) => {
  Models.Item.destroy({where: {id: req.params.id}})
  .then(data => {
    res.status(200).send({result: 200, data: data});
  }).catch((err) => {
    console.log(err);
    res.status(500).send({result: 500, error: err.message});
  });
};

module.exports = {
  getItems,
  searchItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};