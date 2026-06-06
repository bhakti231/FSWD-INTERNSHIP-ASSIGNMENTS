const express = require("express");
const bookRoutes = require("./routes/bookRoutes");
const authorRoutes = require("./routes/authorRoutes");

const app = express();
const PORT = 5001;

app.use(express.json());
app.use("/books", bookRoutes);
app.use("/authors", authorRoutes);

app.get("/", (req, res) => {
  res.send("Bookstore API is running.");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
