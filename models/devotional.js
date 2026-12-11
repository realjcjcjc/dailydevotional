const mongoose = require("mongoose");

const devSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    },
    reference: {
        type: String,
        required: true
    }
});

const devotional = mongoose.model("Devotional", devSchema);
module.exports = devotional;