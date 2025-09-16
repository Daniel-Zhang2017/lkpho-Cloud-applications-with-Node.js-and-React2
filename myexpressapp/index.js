 // Import the Express.js library
const express = require('express');

// Create an instance of an Express application
const app = new express();

// Define the port number
const port = 8080;

// Define the root route to send a welcome message
app.get("/", (req, res) => {
    res.send("Hello World! hh!Welcome to the express server");
});

// Define a route to send login details as a JSON string
app.get("/loginDetails", (req, res) => {
    res.send(JSON.stringify(loginDetails));
});

// Define a route to handle login requests and store login details
app.post("/login/:name", (req, res) => {
    loginDetails.push({ "name": req.params.name, "login_time": new Date() });
    res.send(req.params.name + ", You are logged in!");
});

// Define a dynamic route to greet users by name
app.get("/:name", (req, res) => {
    res.send("Hello " + req.params.name);
});

// Route to handle requests to the root path "/"
app.get("/", (req, res) => {
    return res.send("Hello World! hh");
});

// Start the server and listen on the specified port
let server = app.listen(port, () => {
    console.log("Listening at http://localhost:" + port);
});