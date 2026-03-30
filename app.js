const express = require('express');
const app = express();
const personneRoute = require('./routes/personne');
const swaggerUi = require('swagger-ui-express');
const swaggerOutput = require('./swagger-output.json'); // ← fichier auto-généré

app.use(express.json()); // ← toujours en premier

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerOutput));
app.use('/personnes', personneRoute);

module.exports = app;