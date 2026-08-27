
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Express App";
const ENVIRONMENT = process.env.ENVIRONMENT || "unknown";

app.get("/", (req, res) => {
  res.json({
    message: "Hello from Node.js + Express",
    app: APP_NAME,
    environment: ENVIRONMENT
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Express server running on port ${PORT}`);
});

