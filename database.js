const sqlite = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');

async function initDb() {
    const db = await sqlite.open({
        filename: path.join(__dirname, 'tickets.db'), // safe path
        driver: sqlite3.Database
    });

    // Create the seats table
    await db.run(`
        CREATE TABLE IF NOT EXISTS seats (
            id INTEGER PRIMARY KEY,
            row TEXT NOT NULL,
            number INTEGER NOT NULL,
            is_booked BOOLEAN NOT NULL DEFAULT 0,
            booked_by_persona TEXT
        )
    `);

    // Populate seats if empty
    const count = await db.get("SELECT COUNT(*) as count FROM seats");
    if (count.count === 0) {
        const rows = ['A', 'B', 'C', 'D', 'E']; // 5 rows
        const statements = [];
        for (const row of rows) {
            for (let num = 1; num <= 10; num++) {
                statements.push(db.run(
                    "INSERT INTO seats (row, number) VALUES (?, ?)",
                    [row, num]
                ));
            }
        }
        await Promise.all(statements);
        console.log("Database initialized with 50 seats!");
    } else {
        console.log("Database already populated.");
    }

    await db.close();
}

initDb().catch(err => console.error("DB Initialization Error:", err));
