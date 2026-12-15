"use strict";
const Models = require('../models');

const getUsers = (req, res) => {
    Models.User.findAll({})
      .then((data) => {
        res.status(200).send({result: 200, data: data})
      })
      .catch((err) => {
        console.log(err);
        res.status(500).send({result: 500, error: err.message});
      });
};

const createUser = (req, res) => {
  Models.User.create(req.body)
  .then((data) => {
    res.status(201).send({result: 201, data: data});
  })
  .catch((err) => {
    console.log(err);
    res.status(500).send({result: 500, error: err.message});
  });
};

const getUserById = (req, res) => {
  Models.User.findByPk(req.params.id)
    .then((data) => {
      if (!data) {
        return res.status(404).send({ result: 404, error: "user not found" });
      }
      res.status(200).send({ result: 200, data: data });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({ result: 500, error: err.message });
    });
};

const updateUser = (req, res) => {
  Models.User.update(req.body, {where: {id: req.params.id}, returning: true})
  .then(data => {
    res.status(200).send({result: 200, data: data});
  }).catch((err) => {
    console.log(err);
    res.status(500).send({result: 500, error: err.message});
  });
};

const deleteUser = (req, res) => {
  Models.User.destroy({where: {id: req.params.id}})
  .then(data => {
    res.status(200).send({result: 200, data: data});
  }).catch((err) => {
    console.log(err);
    res.status(500).send({result: 500, error: err.message});
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};