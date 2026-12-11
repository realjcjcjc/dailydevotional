const mongoose = require("mongoose");

const verseSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    reference: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: true
    }
});

const dailyVerse = mongoose.model("DailyVerse", verseSchema);
module.exports = dailyVerse;