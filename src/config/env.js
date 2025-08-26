// This line of code is used to load environment variables from a .env file into the process's environment.

// The dotenv package is a zero-dependency module that loads environment variables from a .env file into process.env.

// Here's what happens step-by-step:

// require('dotenv')
//  - This part of the code requires the dotenv module. If the module is installed in your project, 
// this line fetches and requires it for use.

// .config() 
// - This method, once the dotenv module is loaded, is called to configure the environment variables. It reads the 
// .env file located in the root directory of your Node.js project.

// The .env file should contain key-value pairs in the format  KEY=VALUE, with one pair per line. For example:

// DB_USER=myusername
// DB_PASSWORD=mypassword
// PORT=3000

// After executing require('dotenv').config();, these variables (DB_USER, DB_PASSWORD, PORT) will be available in 
// process.env and can be accessed in your code like so: process.env.DB_USER.

// This practice helps keep sensitive information (like database credentials) out of your codebase and 
// version control systems, enhancing security.

require('dotenv').config();