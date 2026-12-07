const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let films = [
     {
        id: 1,
        title: "Princess Mononoke",
        category: "Anime",
        description: "A young warrior becomes caught in a conflict between humans and the forest.",
        rating: 5,
        favorite: true,
        year: 1997,
        image_url: "https://image.tmdb.org/t/p/original/pdtzEreKvKAlqa2YEBaGwiA45V8.jpg"
    },
    {
        id: 2,
        title: "The End of Evangelion",
        category: "Anime",
        description: "A psychological science-fiction film that continues the story of Neon Genesis Evangelion.",
        rating: 5,
        favorite: true,
        year: 1997,
        image_url: "https://image.tmdb.org/t/p/original/6Gp2IvHHfywid87zKQV7SNXSKpf.jpg"
    },
    {
        id: 3,
        title: "Spirited Away",
        category: "Anime",
        description: "A young girl enters a mysterious spirit world and tries to save her parents.",
        rating: 5,
        favorite: true,
        year: 2001,
        image_url: "https://image.tmdb.org/t/p/original/jUo8cNmU400WtZiJss45HNXlQ2e.jpg"
    },
    {
        id: 4,
        title: "Attack on Titan",
        category: "Anime",
        description: "Humanity fights for survival against giant Titans that threaten their existence.",
        rating: 4,
        favorite: false,
        year: 2013,
        image_url: "https://image.tmdb.org/t/p/original/qHNhYyhkGLHEJtOg3QxpHPWdlde.jpg"
    },
    {
        id: 5,
        title: "Backrooms",
        category: "Horror",
        description: "A strange doorway appears in the basement of a furniture showroom.",
        rating: 4,
        favorite: false,
        year: 2026,
        image_url: "https://image.tmdb.org/t/p/original/bMqwE71zfqKFUkgfPowtNDIIkMG.jpg"
    },
    {
        id: 6,
        title: "Perfect Blue",
        category: "Psychological",
        description: "A former pop idol struggles to distinguish reality from illusion.",
        rating: 5,
        favorite: true,
        year: 1997,
        image_url: "https://image.tmdb.org/t/p/original/6ZVR349WpEYKkOcQ0uWkVrPEEO2.jpg"
    }
];

app.get('/', (req, res) => {
    res.send('Welcome to the Film API!');
});

app.get('/api/films', (req, res) => {
    res.json(films);
});

app.put('/api/films/:id', (req, res) => {
    const id = Number(req.params.id);

    const film = films.find(item => item.id === id);

    if (!film) {
        return res.status(404).json({
            message: 'Film not found'
        });
    }

    Object.assign(film, req.body);

    res.json(film);
});

app.post('/api/films', (req, res) => {
    const newFilm = {
        id: films.length > 0 
        ? Math.max(...films.map(film => film.id)) + 1
        : 1,
        title: req.body.title,
        category: req.body.category,
        description: req.body.description,
        rating: req.body.rating,
        favorite: req.body.favorite,
        year: req.body.year,
        image_url: req.body.image_url
    };

    films.push(newFilm);

    res.status(201).json(newFilm);
});

app.delete('/api/films/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const filmIndex = films.findIndex(film => film.id === id);

    if (filmIndex === -1) {
        return res.status(404).json({
            message: 'Film not found'
        });
    }

    const deletedFilm = films.splice(filmIndex, 1);

    res.json({
        message: 'Film deleted successfully',
        film: deletedFilm[0]
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});