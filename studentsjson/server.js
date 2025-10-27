import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.get("/", (req, res) => {
  fs.readFile(path.join(__dirname, "students.json"), "utf8", (err, jsonData) => {
    if (err) {
      return res.status(500).send("Error reading student.json file");
    }

    const students = JSON.parse(jsonData);
    res.render("index", { std: students }); 
  });
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
