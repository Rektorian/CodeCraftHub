// Importing mongoose, a MongoDB object modeling tool for Node.js
const mongoose = require('mongoose');

/**
 * Connects to MongoDB using the URI stored in the environment variable MONGO_URI.
 * This function uses async/await for handling the promise returned by mongoose.connect.
 * It logs a success message if the connection is established, and an error message if it fails.
 * In case of failure, it exits the process with a status code of 1.
 *
 * @returns {Promise<void>} - A promise that resolves when the connection is successful.
 */
const connectDB = async () => {
    try {
        // Connect to MongoDB with specified options
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true, // Use the new URL parser
            useUnifiedTopology: true // Use the unified topology
        });
        console.log('MongoDB connected successfully.'); // Log success message
    } catch (error) {
        // Log error message and exit process if connection fails
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    }
};

// Export the connectDB function to be used in other modules
module.exports = connectDB;