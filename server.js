const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// SQLite setup
const db = new sqlite3.Database("inventory.db");

// Create table
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      qty INTEGER,
      barcode TEXT UNIQUE
    )
  `);
});

// Routes
app.get("/api/items", (req, res) => {
  db.all("SELECT * FROM items ORDER BY id DESC", [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

app.post("/api/scan", (req, res) => {
  const { barcode } = req.body;
  db.run(
    "UPDATE items SET qty = qty - 1 WHERE barcode = ? AND qty > 0",
    [barcode],
    function (err) {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ success: true });
    }
  );
});

app.post("/api/restock", (req, res) => {
  const { barcode } = req.body;
  db.run("UPDATE items SET qty = qty + 1 WHERE barcode = ?", [barcode], function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ success: true });
  });
});

app.post("/api/add", (req, res) => {
  const { name, qty, barcode } = req.body;
  db.run(
    "INSERT INTO items (name, qty, barcode) VALUES (?, ?, ?)",
    [name, qty, barcode],
    function (err) {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ success: true, id: this.lastID });
    }
  );
});

app.delete("/api/delete/:id", (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM items WHERE id = ?", [id], function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ success: true });
  });
});

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
