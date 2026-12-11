"use strict";

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
        app.listen(portNumber);
        console.log(`Web server started and running at http://localhost:${portNumber}`);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, ".env"),
   quiet: true
});

const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const notes = require("./routes/notes");
const app = express();
const portNumber = 3000;

app.use(bodyParser.urlencoded({extended:false}));
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "templates"));
app.use("/css", express.static(path.resolve(__dirname, "css")));
app.use("/", notes);

startServer();

