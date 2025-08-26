// This code sets up a Mongoose schema for a 'User' collection in a MongoDB database. 
// It defines the structure of user documents, including fields for username, email, password, role, and createdAt. 
// The User model is then created from this schema and made available for use in other parts of the application.

// Import mongoose, a tool for working with MongoDB in Node.js
const mongoose = require('mongoose');

// Define a schema for User documents in MongoDB
const userSchema = new mongoose.Schema({
    // Username field, required and must be unique
    username: {
        type: String,
        required: true,
        unique: true
    },
    // Email field, required and must be unique
    email: {
        type: String,
        required: true,
        unique: true
    },
    // Password field, required
    password: {
        type: String,
        required: true
    },
    // Role field, can be 'student', 'instructor', or 'admin', defaults to 'student'
    role: {
        type: String,
        enum: ['student', 'instructor', 'admin'],
        default: 'student'
    },
    // Created date and time, defaults to current date when creating a new document
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create a Mongoose model based on the userSchema
const User = mongoose.model('User', userSchema);

// Export the User model so it can be used in other parts of the application
module.exports = User;

// *** A Mongoose schema is essentially a blueprint or structure definition for the documents in a MongoDB collection. 
// It outlines the shape of the data that each document in the collection will have, specifying the fields, 
// their data types, and any validation rules or default values.

// When you define a schema with Mongoose, you're telling it how the documents in your MongoDB collection should look. 
// Each field in the schema corresponds to a property in the documents. You can set properties like:
// type
// : The data type of the field (e.g., String, Number, Date, etc.).
// required
// : Whether the field is mandatory.
// unique
// : Ensures that all values in this field are distinct.
// enum
// : Restricts the field to a predefined set of values.
// default
// : Sets a default value for the field.

// Once you have a schema, you can use Mongoose's model function to create a model based on that schema. 
// This model allows you to interact with the MongoDB collection 
// in a more structured and type-safe way, performing operations like creating, reading, updating, 
// and deleting documents.