const express = require("express");

const app = express();
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Welcome to the Hello Server home route.");
});

app.get("/about", (req, res) => {
  res.send("This route shares information about the server.");
});

app.get("/contact", (req, res) => {
  res.send("Contact us at hello@example.com.");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
