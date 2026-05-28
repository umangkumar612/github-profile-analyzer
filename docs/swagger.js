const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'GitHub Profile Analyzer API',
      version: '1.0.0',
      description: 'Fetch and analyze GitHub public profiles and store insights in MySQL.',
    },
    servers: [{ url: 'http://localhost:5000' }],
  },
  apis: ['./server.js', './routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;

