const express = require('express');
const sqlite = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());

let db;

async function openDb() {
    db = await sqlite.open({
        filename: path.join(__dirname, 'tickets.db'),
        driver: sqlite3.Database
    });
    console.log("Database connection established.");
}

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Get all seats
app.get('/api/seats', async (req, res) => {
    try {
        const seats = await db.all('SELECT * FROM seats ORDER BY row, number');
        const seatList = seats.map(seat => ({
            id: seat.id,
            label: `${seat.row}${seat.number}`,
            is_booked: Boolean(seat.is_booked),
            status_msg: seat.is_booked 
                ? `Booked by: ${seat.booked_by_persona}` 
                : "Available"
        }));
        res.json(seatList);
    } catch (error) {
        console.error("Error fetching seats:", error);
        res.status(500).json({ message: "Error fetching seats" });
    }
});

// Book a seat
app.post('/api/book', async (req, res) => {
    const { seat_id, persona } = req.body;
    if (!seat_id) return res.status(400).json({ message: "Select a seat!" });

    try {
        const seat = await db.get("SELECT is_booked FROM seats WHERE id = ?", seat_id);

        if (!seat) return res.status(404).json({ message: "Seat not found!" });
        if (Boolean(seat.is_booked)) return res.status(409).json({ message: "Seat already booked!" });

        await db.run(
            "UPDATE seats SET is_booked = 1, booked_by_persona = ? WHERE id = ?",
            [persona || 'Guest', seat_id]
        );

        res.json({
            message: `Seat ${seat_id} successfully booked for ${persona}!`,
            seat_id
        });
    } catch (error) {
        console.error("Booking error:", error);
        res.status(500).json({ message: "Booking failed" });
    }
});

openDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log("Run 'node database.js' once before starting server if DB not initialized.");
    });
}).catch(err => console.error("Failed to start server:", err));
