const express = require("express");

const app = express();

app.use("/test", (req, res) => {
  res.send("This is node js");
});

app.use("/", (req, res) => {
  res.send("This is global page");
});

app.listen(8000, () => {
  console.log("Server started on port 8000");
});
