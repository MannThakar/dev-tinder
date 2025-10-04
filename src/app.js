const express = require("express");

const app = express();

const users = [
  {
    name: "John",
    age: 30,
  },
  {
    name: "Jane",
    age: 25,
  },
  {
    name: "Bob",
    age: 35,
  },
  {
    name: "Alice",
    age: 40,
  },
];

// app.use("/", (req, res) => {
//   res.send("This is global page");
// });

app.get("/users", (req, res) => {
  res.json({
    message: "This is for the get users",
    users: users.map((user) => ({
      name: user.name,
      age: user.age,
    })),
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
