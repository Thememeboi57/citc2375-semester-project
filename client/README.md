# Film Archive Website

## Project Description

The Film Archive Website is a website dedicated to my love of anime and movies. It allows me to store, organize, and manage films and anime, along with their descriptions, ratings, posters, and external review links.

## Project Features

- Browse a collection of films and anime.
- Filter films by category.
- Add new films to the archive.
- Delete films from the archive.
- Mark films as favorites.
- Display film posters, descriptions, ratings, and release years.
- Include links to external film and anime reviews.

## Technologies Used

- React
- TypeScript
- JavaScript
- Vite
- Node.js
- Express.js
- SQLite
- HTML
- CSS

## Project Deployment

- **GitHub Repository:** https://github.com/Thememeboi57/citc2375-semester-project
- **Live Website:** https://citc2375-film-archive.onrender.com
- **Backend API:** https://citc2375-film-archive-api.onrender.com/api/films

## Project Structure

The project is divided into two main folders:

- **client:** Contains the React frontend, components, pages, and styling.
- **server:** Contains the Express backend, API routes, and SQLite database.

### Frontend

1. Open another terminal in the `client` folder.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the React development server:

   ```bash
   npm run dev
   ```

Make sure the frontend's `VITE_API_URL` environment variable points to the backend address you want to use.

## Project Progress
- Created the original static website.
- Converted the frontend to React.
- Connected the frontend to an Express API.
- Added a SQLite database to store film information.
- Implemented adding and deleting films.
- Added favorite functionality.
- Added category filtering.
- Added film posters and external review links.
- Deployed the frontend and backend using Render.