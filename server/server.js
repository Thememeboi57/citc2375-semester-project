const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const databasePath = path.join(__dirname, 'database', 'films.db');

fs.mkdirSync(path.dirname(databasePath), { recursive: true });

const db = new Database(databasePath);

// Create the films table
db.exec(`
    CREATE TABLE IF NOT EXISTS films (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT,
        rating INTEGER,
        favorite INTEGER DEFAULT 0,
        year INTEGER,
        image_url TEXT
    )
`);

// Add the original six films if the table is empty
const filmCount = db.prepare(
    'SELECT COUNT(*) AS count FROM films'
).get().count;

if (filmCount === 0) {
    const starterFilms = [
        {
            title: 'Princess Mononoke',
            category: 'Animation',
            description: 'Ashitaka, a prince of the disappearing Emishi people, is cursed by a demonized boar god and must journey to the west to find a cure. Along the way, he encounters San, a young human woman fighting to protect the forest, and Lady Eboshi, who is trying to destroy it. Ashitaka must find a way to bring balance to this conflict.',
            rating: 5,
            favorite: true,
            year: 1997,
            image_url: 'https://image.tmdb.org/t/p/original/pdtzEreKvKAlqa2YEBaGwiA45V8.jpg',
            review_url: 'https://boxd.it/9hdDL7'
        },
        {
            title: 'The End of Evangelion',
            category: 'Anime',
            description: 'SEELE orders an all-out attack on NERV, aiming to destroy the Evas before Gendo can advance his own plans for the Human Instrumentality Project. Shinji is pushed to the limits of his sanity as he is forced to decide the fate of humanity.',
            rating: 5,
            favorite: true,
            year: 1997,
            image_url: 'https://image.tmdb.org/t/p/original/6Gp2IvHHfywid87zKQV7SNXSKpf.jpg',
            review_url: 'https://boxd.it/dKk8dP'
        },
        {
            title: 'Spirited Away',
            category: 'Animation',
            description: 'A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.',
            rating: 5,
            favorite: true,
            year: 2001,
            image_url: 'https://image.tmdb.org/t/p/original/jUo8cNmU400WtZiJss45HNXlQ2e.jpg',
            review_url: 'https://boxd.it/b88yuv'
        },
        {
            title: 'Attack on Titan',
            category: 'Anime',
            description: 'When man-eating Titans first appeared 100 years ago, humans found safety behind massive walls that stopped the giants in their tracks. But the safety they have had for so long is threatened when a colossal Titan smashes through the barriers, causing a flood of the giants into what had been the humans’ safe zone.',
            rating: 4,
            favorite: false,
            year: 2013,
            image_url: 'https://image.tmdb.org/t/p/original/qHNhYyhkGLHEJtOg3QxpHPWdlde.jpg',
            review_url: 'https://myanimelist.net/reviews.php?id=620715'
        },
        {
            title: 'Backrooms',
            category: 'Horror',
            description: 'A strange doorway appears in the basement of a furniture showroom.',
            rating: 4,
            favorite: false,
            year: 2026,
            image_url: 'https://image.tmdb.org/t/p/original/bMqwE71zfqKFUkgfPowtNDIIkMG.jpg',
            review_url: 'https://boxd.it/eYwZgb'
        },
        {
            title: 'Perfect Blue',
            category: 'Psychological',
            description: 'Rising pop star Mima quits singing to pursue a career as an actress. After she takes up a role on a popular detective show, her handlers and collaborators begin turning up murdered. Harboring feelings of guilt and haunted by visions of her former self, Mima’s reality and fantasy meld into a frenzied paranoia.',
            rating: 5,
            favorite: true,
            year: 1997,
            image_url: 'https://image.tmdb.org/t/p/original/6ZVR349WpEYKkOcQ0uWkVrPEEO2.jpg',
            review_url: 'https://boxd.it/7qc5tB'
        }
    ];

    const insertFilm = db.prepare(`
        INSERT INTO films
        (title, category, description, rating, favorite, year, image_url, review_url)
        VALUES
        (@title, @category, @description, @rating, @favorite, @year, @image_url, @review_url)
    `);

    const insertMany = db.transaction((films) => {
        for (const film of films) {
            insertFilm.run({
                ...film,
                favorite: film.favorite ? 1 : 0
            });
        }
    });

    insertMany(starterFilms);
}

// Convert SQLite favorite values (0 or 1) to JavaScript booleans
function formatFilm(film) {
    if (!film) return film;

    return {
        ...film,
        favorite: Boolean(film.favorite)
    };
}

// GET all films
app.get('/api/films', (req, res) => {
    const films = db.prepare(
        'SELECT * FROM films ORDER BY id'
    ).all();

    res.json(films.map(formatFilm));
});

// GET one film
app.get('/api/films/:id', (req, res) => {
    const film = db.prepare(
        'SELECT * FROM films WHERE id = ?'
    ).get(Number(req.params.id));

    if (!film) {
        return res.status(404).json({
            message: 'Film not found'
        });
    }

    res.json(formatFilm(film));
});

// POST a new film
app.post('/api/films', (req, res) => {
    const {
        title,
        category,
        description = '',
        rating = 0,
        favorite = false,
        year = null,
        image_url = '',
        review_url = ''
    } = req.body;

    if (!title || !category) {
        return res.status(400).json({
            message: 'Title and category are required'
        });
    }

    const result = db.prepare(`
        INSERT INTO films
        (title, category, description, rating, favorite, year, image_url, review_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
        title,
        category,
        description,
        rating,
        favorite ? 1 : 0,
        year,
        image_url,
        review_url
    );

    const newFilm = db.prepare(
        'SELECT * FROM films WHERE id = ?'
    ).get(result.lastInsertRowid);

    res.status(201).json(formatFilm(newFilm));
});

// PUT: update a film
app.put('/api/films/:id', (req, res) => {
    const id = Number(req.params.id);

    const film = db.prepare(
        'SELECT * FROM films WHERE id = ?'
    ).get(id);

    if (!film) {
        return res.status(404).json({
            message: 'Film not found'
        });
    }

    const allowedFields = [
        'title',
        'category',
        'description',
        'rating',
        'favorite',
        'year',
        'image_url',
        'review_url'
    ];

    const updates = {};

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(req.body, field)) {
            updates[field] = req.body[field];
        }
    }

    if (Object.keys(updates).length > 0) {
        const fields = Object.keys(updates);

        const assignments = fields.map(
            field => `${field} = @${field}`
        );

        const values = { ...updates, id };

        if (Object.prototype.hasOwnProperty.call(updates, 'favorite')) {
            values.favorite = updates.favorite ? 1 : 0;
        }

        db.prepare(`
            UPDATE films
            SET ${assignments.join(', ')}
            WHERE id = @id
        `).run(values);
    }

    const updatedFilm = db.prepare(
        'SELECT * FROM films WHERE id = ?'
    ).get(id);

    res.json(formatFilm(updatedFilm));
});

// DELETE a film
app.delete('/api/films/:id', (req, res) => {
    const result = db.prepare(
        'DELETE FROM films WHERE id = ?'
    ).run(Number(req.params.id));

    if (result.changes === 0) {
        return res.status(404).json({
            message: 'Film not found'
        });
    }

    res.json({
        message: 'Film deleted successfully'
    });
});

// Test route
app.get('/', (req, res) => {
    res.send('Film Archive API is running with SQLite!');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});