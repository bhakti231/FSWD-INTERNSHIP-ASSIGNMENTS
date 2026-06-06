const express = require("express");

const router = express.Router();

const authors = [
  { id: 1, name: "Paulo Coelho", country: "Brazil" },
  { id: 2, name: "A. P. J. Abdul Kalam", country: "India" }
];

router.get("/", (req, res) => {
  res.json(authors);
});

router.get("/:id", (req, res) => {
  const author = authors.find((item) => item.id === Number(req.params.id));

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  res.json(author);
});

module.exports = router;
