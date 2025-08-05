const express = require("express");
const fs = require("fs");
const csv = require("csv-parser");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/particles", (req, res) => {
  const results = [];
  fs.createReadStream("data/particle-data.csv") // adjust path
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", () => {
      res.json(results);
    });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
