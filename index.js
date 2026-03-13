const express = require("express");
const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "parking_db",
});
db.connect((err) => {
  if (err) {
    console.log("Database not connected");
  } else {
    console.log("Database connected");
  }
});

const app = express();
app.use(express.json());
app.use(require("cors")());

app.get("/", (req, res) => {
  res.send("Server running...");
});

app.listen(4000, () => {
  console.log("Server started on port 4000");
});
