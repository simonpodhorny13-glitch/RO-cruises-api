const express = require("express");
const app = express();

app.use(express.json());

// TEMP fake data (later from DB)
const voyages = {
  42: {
    voyageId: 42,
    cabins: ["1A", "2A"],
    seats: ["3B", "4C"]
  }
};

// GET voyage data
app.get("/voyage/:id", (req, res) => {
  const id = req.params.id;
  const voyage = voyages[id];

  if (!voyage) {
    return res.status(404).json({ error: "Voyage not found" });
  }

  res.json(voyage);
});

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
