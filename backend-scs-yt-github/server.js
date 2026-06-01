// const fs = require("fs");

// fs.writeFile("output.tsx", "Write a new file", (err) => {
//   if (err) console.log(err);
//   console.log("File created successfully");
// });

// const http = require("http");

// // function requestListener(req, res) {
// //   console.log(req);
// // }
// // http.createServer(requestListener);

// const server = http.createServer((req, res) => {
//   // console.log({ url: req.url, method: req.method, headers: req.headers });

//   if (req.url === "/") {
//     res.setHeader("Content-Type", "text/html");
//     res.write("<html>");
//     res.write("<head><title>Home Page</title></head>");
//     res.write("<body><h1>Home Page</h1></body>");
//     res.write("</html>");
//     return res.end();
//   } else if (req.url === "/products") {
//     res.setHeader("Content-Type", "text/html");
//     res.write("<html>");
//     res.write("<head><title>Products Page</title></head>");
//     res.write("<body><h1>Products Page</h1></body>");
//     res.write("</html>");
//     return res.end();
//   }

//   res.setHeader("Content-Type", "text/html");
//   res.write("<html>");
//   res.write("<head><title>Default Page</title></head>");
//   res.write("<body><h1>Default Page</h1></body>");
//   res.write("</html>");
//   return res.end();

//   // process.exit(); // stop event loop
// });

// const PORT = 3000;
// server.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

const http = require("http");
const cartHandler = require("./cart");

const server = http.createServer(cartHandler);

let num = 10;

if ((num = 5)) {
  console.log(num);
} else {
  console.log("num is not 5");
}

server.listen(3000);
