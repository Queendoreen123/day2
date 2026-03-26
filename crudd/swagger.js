const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "CRUD API",
            version: "1.0.0",
            description: "Simple CRUD API with Swagger"
        },
        servers: [
            { url: "http://localhost:3000" }
        ]
    },
    apis: ["./routes/*.js"]
};

const specs = swaggerJsdoc(options);
module.exports = specs;