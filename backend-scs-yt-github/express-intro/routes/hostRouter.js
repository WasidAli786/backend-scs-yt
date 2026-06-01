const express = require("express");
const hostRouter = express.Router();

hostRouter.get("/add-home", (req, res) => {
  res.send(`
    <h1>Add a New Home</h1>
    <form action="/add-home" method="POST">
    <input type="text" name="home" placeholder="Add new home" />
    <input type="submit" />
    </form>  
  `);
});

hostRouter.post("/add-home", (req, res) => {
  console.log(req.body);
  res.send("<h1>Home created successfully</h1>");
});

module.exports = hostRouter;
