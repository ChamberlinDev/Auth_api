const models = require("../models");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");
const Validator = require("fastest-validator");

async function register(req, res) {
  try {
    const champs_p = {
      nom: { type: "string", optional: false, max: 25 },
      prenom: { type: "string", optional: false, max: 30 },
      email: { type: "email", optional: false },
      password: { type: "string", min: 8, max: 12 },
    };

    const validation = new Validator();
    const retour_valid = validation.compile(champs_p)(req.body);
    if (!retour_valid) {
      return res.status(400).json({
        message: "Erreur de validation",
        error: retour_valid,
      });
    }

    const verif = await models.Personne.findOne({
      where: { email: req.body.email },
    });
    if (verif) {
      return res.status(400).json({
        message: "Email existe deja",
        details: "Veuillez saisir un autre mail",
      });
    }
    const hash = await bcryptjs.hash(req.body.password, 12);

    const personne = await models.Personne.create({
      nom: req.body.nom,
      prenom: req.body.prenom,
      email: req.body.email,
      password: hash,
    });
    res.status(201).json({
      message: "Personne a joutée avec succès",
      details: personne,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur de serveur",
      error: error.message,
    });
  }
}

async function login(req, res) {
  models.Personne.findOne({ where: { email: req.body.email } })
    .then((personne) => {
      if (personne === null) {
        return res
          .status(401)
          .json({ message: "Email ou mot de passe incorrect" });
      }

      bcryptjs.compare(
        req.body.password,
        personne.password,
        function (err, result) {
          if (!result) {
            return res
              .status(401)
              .json({ message: "Email ou mot de passe incorrect" });
          }

          const token = jwt.sign(
            { email: personne.email, id: personne.id },
            "secret123",
            { expiresIn: "7d" },
          );

          res.status(200).json({
            message: "Connexion reussie",
            token: token,
          });
        },
      );
    })
    .catch((error) => {
      res
        .status(500)
        .json({ message: "Erreur serveur", erreur: error.message });
    });
}

module.exports = {
  register: register,
  login: login,
};
