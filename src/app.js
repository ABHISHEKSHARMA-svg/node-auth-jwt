require("dotenv").config();
const express = require("express");
const app = express();
const registerAuthRoutes = require("./routes/registerAuth.js");
const connecteDb = require("./config/connectedDB.js");
connecteDb();

app.use(express.json());


app.use("/auth" , registerAuthRoutes);
 
//testing route
app.get("/test", (req, res) => {
  res.send("Hello, World!");
});
module.exports = app;