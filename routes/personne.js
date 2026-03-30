const express = require('express');
const router = express.Router();
const personneController = require('../controllers/personne.controller');

/**
 * @swagger
 * tags:
 *   name: Personnes
 *   description: Inscription et connexion
 */

/**
 * @swagger
 * /personnes/register:
 *   post:
 *     summary: Inscription d'une personne
 *     tags: [Personnes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nom, prenom, email, password]
 *             properties:
 *               nom:
 *                 type: string
 *                 example: Dupont
 *               prenom:
 *                 type: string
 *                 example: Jean
 *               email:
 *                 type: string
 *                 example: jean@gmail.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       201:
 *         description: Enregistrement réussi
 *       400:
 *         description: Email déjà utilisé
 */
router.post('/register', personneController.register);

/**
 * @swagger
 * /personnes/login:
 *   post:
 *     summary: Connexion d'une personne
 *     tags: [Personnes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: jean@gmail.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Connexion réussie + token JWT
 *       401:
 *         description: Email ou mot de passe incorrect
 */
router.post('/login', personneController.login);

module.exports = router;