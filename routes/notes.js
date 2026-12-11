const express = require("express");
const router = express.Router();
const Note = require("../models/devotional");
const DailyVerse = require("../models/verse");
const dailyVerse = require("../dailyVerse");

router.get("/", async (request, response) => {
    try {
        const notes = await Note.find({});
        let verse;
        let note = "No notes yet.";

        if (notes.length > 0) {
            note = "";
            notes.forEach(savedNote => {
                note += `${savedNote.reference}\n${savedNote.text}\n\n`;
            });
        }

        try {
            verse = await dailyVerse();
        } catch (error) {
            response.status(502).send("Bad Gateway");
            return;
        }

        let variables = {
            verse,
            note
        };

        response.render("index", variables);
    } catch (error) {
        response.status(500).send("Could not load notes from MongoDB. Please try again.");
    }
});

router.post("/notes", async (request, response) => {
    if (!request.body || typeof request.body.text !== "string" || request.body.text.trim() === "") {
        response.status(400).send("Please enter a note. Go back and try again.");
        return;
    }

    if (typeof request.body.day !== "string" || request.body.day === "") {
        response.status(400).send("Missing verse");
        return;
    }

    try {
        const verses = await DailyVerse.find({ _id: request.body.day });
        if (verses.length === 0) {
            response.status(400).send("Verse not found");
            return;
        }
        const verse = verses[0];
        await Note.create({
            text: request.body.text.trim(),
            reference: verse.reference,
        });
        response.redirect("/");
    } catch (error) {
        response.status(500).send("Could not save your note to MongoDB.");
    }
});

module.exports = router;