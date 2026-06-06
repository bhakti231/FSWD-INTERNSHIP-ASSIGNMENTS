const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");
require("dotenv").config();

const app = express();
const PORT = 5004;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Blogging platform schemas are ready.",
    collections: ["users", "posts", "comments"]
  });
});

app.get("/schema-info", (req, res) => {
  res.json({
    userFields: Object.keys(User.schema.paths),
    postFields: Object.keys(Post.schema.paths),
    commentFields: Object.keys(Comment.schema.paths)
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection failed:", error.message);
  });
