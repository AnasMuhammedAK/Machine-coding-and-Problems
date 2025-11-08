import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to express simple server");
});

app.get("/hello", (req, res) => {
  res.send("Hello World");
});

// simple request logger middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.listen(5000, () => console.log("Server running on port 5000"));
