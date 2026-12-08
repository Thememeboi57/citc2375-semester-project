const Database = require('better-sqlite3');
const path = require('path');

const databasePath = path.join(__dirname, 'database', 'films.db');
const db = new Database(databasePath);

db.exec(`
    ALTER TABLE films ADD COLUMN review_url TEXT;
`);

console.log('Database updated successfully!');

db.close();