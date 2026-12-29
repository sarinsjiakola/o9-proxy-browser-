const http = require("http");
const fs = require("fs");
const path = require("path");

http.createServer((req, res) => {
  fs.readFile(path.join(__dirname, "index.html"), (err, page) => {
    if (err) {
      res.writeHead(500);
      return res.end("index.html is missing");
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(page);
  });
}).listen(process.env.PORT || 3000);
