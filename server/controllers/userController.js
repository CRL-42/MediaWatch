"use strict";
const Models = require('../models');
const bcrypt = require("bcryptjs");

const getUsers = (req, res) => {
    Models.User.findAll({
      attributes: ["id", "name", "email"],
    })
      .then((data) => {
        res.status(200).send({result: 200, data: data})
      })
      .catch((err) => {
        console.log(err);
        res.status(500).send({result: 500, error: err.message});
      });
};

const createUser = (req, res) => {
  const { name, email, password } = req.body;

  bcrypt.hash(password, 12)
    .then((passwordHash) =>
      Models.User.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: passwordHash,
      }),
    )
    .then((user) =>
      res.status(201).send({
        result: 201,
        data: { id: user.id, name: user.name, email: user.email },
      }),
    )
    .catch((error) => {
      if (error.name === "SequelizeUniqueConstraintError") {
        return res.status(409).send({
          result: 409,
          error: "An account with that email already exists.",
        });
      }

      console.error(error);
      return res.status(500).send({
        result: 500,
        error: "Unable to create account.",
      });
    });
};

const getUserById = (req, res) => {
  Models.User.findByPk(req.params.id, {
    attributes: ["id", "name", "email"],
  })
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

const loginUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({
      result: 400,
      error: "Email and password are required.",
    });
  }

  Models.User.findOne({ where: { email } })
    .then((user) => {
      if (!user) {
        return res.status(401).send({
          result: 401,
          error: "Invalid email or password.",
        });
      }

      return bcrypt.compare(password, user.password).then((passwordMatches) => {
        if (!passwordMatches) {
          return res.status(401).send({
            result: 401,
            error: "Invalid email or password.",
          });
        }

        return res.status(200).send({
          result: 200,
          data: {
            id: user.id,
            name: user.name,
            email: user.email,
          },
        });
      });
    })
    .catch((error) => {
      console.error(error);
      return res.status(500).send({
        result: 500,
        error: "Unable to sign in.",
      });
    });
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
};