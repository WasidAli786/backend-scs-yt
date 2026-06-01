const express = require("express");
const userRouter = express.Router();

userRouter.get("/", (req, res) => {
  res.send(`
    <h1>Welcome Page</h1>
    <a href="/add-home">Add Home</a>
  `);
});

module.exports = userRouter;
