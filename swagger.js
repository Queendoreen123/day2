const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express"); // Capital Ui

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Swagger API",
      version: "2.0.0",
      description: "Hello, this is my first Swagger setup",
    },
    servers: [{ url: "http://localhost:3000" }],
  },
  apis: ["./index.js"], // Path to files with Swagger comments
};

const specs = swaggerJsdoc(options);

module.exports = { specs, swaggerUi }; // Export the correct object