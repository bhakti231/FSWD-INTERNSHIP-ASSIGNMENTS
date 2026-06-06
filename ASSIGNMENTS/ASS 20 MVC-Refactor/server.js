const express = require("express");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = 5003;

app.use(express.json());
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("MVC Task API is running.");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
