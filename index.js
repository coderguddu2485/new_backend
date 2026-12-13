const express = require('express'); // Import the Express library to create a web server.
// import express from "express"; // Import the Express library to create a web server.
const app = express()
require('dotenv').config(); // Load environment variables from a .env file into process.env
const port = process.env.PORT || 3000; // Set the port to the value from the .env file or default to 3000 if not specified.

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/about',(req,res)=>{
  res.send('<h1>About Page</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
const guthu8b ={"name":"guddu singh","age":22,"city":"delhi"}
// this is the listen part of the code, it is used to start the server and listen for incoming requests on the specified port. In this case, the server will listen on port 3000. When the server is successfully started, it will log a message to the console indicating that it is listening on that port.
app.get("/git8b",(req,res)=>{
  res.json(guthu8b)
})
app.get("/git7b",(req,res)=>{
  res.json({"name":"guddu singh","age":22,"city":"delhi"})
})
