const express = require("express");
const cors = require("cors");

const livreRoutes =require("./routes/livreRoutes");
const adherentRoutes = require("./routes/adherentRoutes");
const empruntRoutes = require("./routes/empruntRoutes");


const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/livres", livreRoutes);
app.use("/api/adherents", adherentRoutes);
app.use("/api/emprunt", empruntRoutes); 
module.exports = app;