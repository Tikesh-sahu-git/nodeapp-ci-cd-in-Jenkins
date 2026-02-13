const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT ?? 3000;

// Serve static files
// app.use(express.static(__dirname));
app.use(express.static("public"));


// Route for home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
