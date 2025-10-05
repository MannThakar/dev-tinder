const express = require("express");

const app = express();

const users = [
  {
    id: 1,
    name: "John",
    age: 30,
  },
  {
    id: 2,
    name: "Jane",
    age: 25,
  },
  {
    id: 3,
    name: "Bob",
    age: 35,
  },
  {
    id: 4,
    name: "Alice",
    age: 40,
  },
];

app.use(
  "/",
  (req, res, next) => {
    console.log("this is response 1");
    next();
  },
  (req, res, next) => {
    console.log("this is response 2");
    next();
  },
  (req, res, next) => {
    console.log("this is response 3");
    next();
  },
  (req, res) => {
    res.send("this is response 4");
  }
);

app.get("/users", (req, res) => {
  console.log(req.params.id);
  res.json({
    users,
  });
});

app.post("/users", (req, res) => {
  res.send("This is for create users");
});

app.delete("/users", (req, res) => {
  res.send("This is for delete users");
});

app.listen(8000, () => {
  console.log("Server started on port 8000");
});
