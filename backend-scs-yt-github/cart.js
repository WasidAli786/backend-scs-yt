const cartHandler = (req, res) => {
  if (req.url === "/") {
    res.write(`<h1>Home Page</h1>`);
    return res.end();
  } else if (req.url === "/products") {
    res.write(`<h1>Products Page</h1>`);
    return res.end();
  } else if (req.url === "/about") {
    res.write(`<h1>About Page</h1>`);
    return res.end();
  } else if (req.url === "/contact") {
    res.write(`<h1>Cart Page</h1>`);
    return res.end(); // if don't write this end then it will also show the below navigation along with the specific url page
  }

  res.write(`
    <html lang="en">
    <head>
      <title>Shopping Cart</title>
    </head>
    <body>
      <ul>
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/products">Products</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </body>
  </html>
`);
  res.end();
};

module.exports = cartHandler;
