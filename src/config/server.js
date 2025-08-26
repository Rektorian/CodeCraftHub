// Import necessary modules for the server
const express = require('express'); // A web application framework for Node.js
const cors = require('cors'); // Middleware to enable Cross-Origin Resource Sharing (CORS)
// CORS (Cross-Origin Resource Sharing) middleware is a server-side solution that allows a web application running 
// on one domain to make requests to resources on a different domain. 
// By default, web browsers enforce the same-origin policy, which restricts how a document or 
// script loaded from one origin can interact with resources from another origin.

// Without CORS middleware, if your front-end (e.g., a web application running on 
// http://example.com) tries to make an AJAX request to your back-end API (e.g., running on 
// http://api.example.com), the browser will block the request due to the same-origin policy.

// CORS middleware modifies the server's response headers to indicate that it's acceptable for different origins 
// to access its resources. This modification includes headers like Access-Control-Allow-Origin, 
// which specifies the domains that are allowed to access the server's resources. 
// With CORS middleware in place, your front-end can successfully make cross-origin requests to your back-end API.
const bodyParser = require('body-parser'); // Middleware to parse incoming request bodies

/**
 * Initializes the Express application and sets up necessary middleware.
 *
 * @returns {express.Application} - The initialized Express application instance.
 */
const initServer = () => {
    // Create an instance of the Express application
    const app = express();

    // Use CORS middleware to allow requests from different origins
    app.use(cors());

    // Use body-parser middleware to parse JSON bodies of incoming requests
    app.use(bodyParser.json());

    // Return the initialized application instance
    return app;
};

// Export the initServer function to be used in other modules
module.exports = initServer;
