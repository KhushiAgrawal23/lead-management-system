const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const filePath = "leads.json";

//file exists
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, "[]");
}

// Read leads
function readLeads() {
  return JSON.parse(fs.readFileSync(filePath));
}

//Write leads
function writeLeads(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

//Add lead
app.post("/leads", (req, res) => {
  const newLead = req.body;

  newLead.date = new Date().toLocaleString();

  const leads = readLeads();
  leads.push(newLead);
  writeLeads(leads);

  res.json({ message: "Lead added successfully" });
});

//Fetch leads
app.get("/leads", (req, res) => {
  const leads = readLeads();
  res.json(leads);
});

//Remove lead
app.delete("/leads/:index", (req, res) => {
  try {
    const index = parseInt(req.params.index);

    let leads = readLeads();

    console.log("Deleting index:", index);

    if (index >= 0 && index < leads.length) {
      leads.splice(index, 1);
      writeLeads(leads);

      res.json({ message: "Lead deleted successfully" });
    } else {
      res.status(400).json({ message: "Invalid index" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting lead" });
  }
});


app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});