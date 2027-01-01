const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    venue: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        default: "🎓"
    }
});

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;