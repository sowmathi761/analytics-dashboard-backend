const express = require("express");
require("./config/db");

const analyticsRoutes = require("./routes/analytics");

const app = express();

app.use("/analytics", analyticsRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
