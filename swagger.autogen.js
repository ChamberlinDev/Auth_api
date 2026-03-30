const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Mon API Personnes',
    version: '1.0.0',
    description: 'API Node.js + Express + MySQL + JWT',
  },
  host: 'localhost:3000',
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'Authorization',
    },
  },
};

const routes = ['./routes/personne.js'];
const outputFile = './swagger-output.json';

swaggerAutogen(outputFile, routes, doc);