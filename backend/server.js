const Event = require("./models/Event");
require("dotenv").config();

const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Sample campus events
const events = [
    {
        id: 1,
        title: "Tech Fest 2027",
        category: "Technology",
        date: "January 15, 2027",
        venue: "College Auditorium",
        icon: "💻"
    },
    {
        id: 2,
        title: "Cultural Night",
        category: "Cultural",
        date: "January 20, 2027",
        venue: "Main Campus",
        icon: "🎭"
    },
    {
        id: 3,
        title: "Code Challenge",
        category: "Competition",
        date: "January 25, 2027",
        venue: "Computer Lab",
        icon: "🏆"
    }
];

// API to get all events from MongoDB
app.get("/api/events", async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching events"
        });
    }
});
// API to add a new event
app.post("/api/events", async (req, res) => {
    try {
        const newEvent = new Event(req.body);

        const savedEvent = await newEvent.save();

        res.status(201).json(savedEvent);
    } catch (error) {
        res.status(500).json({
            message: "Error adding event",
            error: error.message
        });
    }
});
// Start server
const PORT = 5000;
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});