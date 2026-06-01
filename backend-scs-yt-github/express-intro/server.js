// const express = require("express");

// const app = express();

// //* Middleware
// app.get("/", (req, res, next) => {
//   console.log("First middleware", req.url, req.method);
//   res.send("<h1>First middleware</h1>"); // If we send multiple response in the same routes middleware just like the below one then the server will crash due to the same content set in the headers
//   next(); // Next means it will go the next middleware
// });

// app.post("/products", (req, res, next) => {
//   console.log("Second middleware", req.url, req.method);
//   res.send("<h1>Second middleware</h1>"); // It will also end the res here automatically
//   // next();
// });

// app.use("/", (req, res, next) => {
//   console.log("Another middleware", req.url, req.method);
//   // res.send("<h1>Another middleware</h1>");
//   // next();
// });

// app.listen(3000, (req, res) => {
//   console.log("Server is running on port 3000");
// });

//* Second practice

// const express = require("express");

// const app = express();
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.use((req, res, next) => {
//   console.log("First dummy middleware");
//   next();
// });
// app.use((req, res, next) => {
//   console.log("Second dummy middleware");
//   next();
// });
// // app.use((req, res, next) => {
// //   console.log("Third dummy middleware");
// //   res.send("<h1>Third dummy middleware</h1>");
// // });
// app.get("/", (req, res, next) => {
//   console.log("Handling / get request");
//   res.send("<h1>Handling get request</h1>");
// });
// app.get("/contact-us", (req, res, next) => {
//   console.log("Handling contact us request");
//   res.send(`
//     <h1>Please enter detail</h1>
//     <form action="/contact-us" method="POST">
//     <input type="text" name="name" pleceholder="Enter your name" />
//     <input type="text" name="email" pleceholder="Enter your email" />
//     <input type="submit" />
//     </form>
//   `);
// });
// app.post("/contact-us", (req, res, next) => {
//   console.log(req.body);
//   res.send("<h1>Will get you back shortly</h1>");
// });

// const PORT = 3000;

// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

//* Third practice

const express = require("express");
const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(userRouter);
app.use(hostRouter);

app.use((req, res, next) => {
  console.log(req.url, req.method);
  next();
});

app.use((req, res, next) => {
  res.status(404).send("<h1>404 - Not Found!</h1>");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
