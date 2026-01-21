// Import the express module 
import express from 'express';

// Define a port number where the server will listen 
const PORT = 3000;

//create an Express Application 
const app = express();

// Define "Root" path
app.get('/',(req, res) => {


    // send a message to the client
    res.send("Hello World!");
});

//start the server
app.listen(PORT,() => {
    console.log(`Server is running at 
        http://localhost:${PORT}`);
})