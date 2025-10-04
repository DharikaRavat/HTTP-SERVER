const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

  if (req.url === "/" && req.method === "GET") {
    res.end("Welcome to Home Page");
  }

  else if (req.url === "/about" && req.method === "GET") {
    res.end("This is About Page");
  }

  else if (req.url === "/products" && req.method === "GET") {
    fs.readFile("./db.json", "utf-8", (err, data) => {

      if (err) {
        res.end("Internal Server Error");
      }

      else {
        res.end(data);
      }
    });
  }
  
      else {
        res.end("Page Not Found");
      }
});

server.listen(8080, () => {
  console.log("Server is running at http://localhost:8080");
});
