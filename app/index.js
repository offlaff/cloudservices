const path = require("path");
const express = require("express");
const morgan = require("morgan");

const app = express();
app.use(morgan("combined"));
app.use(express.static(__dirname));
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

const port = process.env.PORT || 80;
app.listen(port, () => console.log("listening on " + port));
