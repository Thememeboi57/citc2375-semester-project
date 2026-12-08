
import { useState } from 'react';

export default function AddItem({ onAddItem }) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [releaseYear, setReleaseYear] = useState('');
    const [rating, setRating] = useState('');
    const [image, setImage] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        try {

        const newItem = {
            title: title,
            category: category,
            description: description,
            year: Number(releaseYear),
            rating: Number(rating),
            image_url: image,
            favorite: false,
        };

        await onAddItem(newItem);

        setTitle('');
        setCategory('');
        setDescription('');
        setReleaseYear('');
        setRating('');
        setImage('');

        alert('Film added successfully!');
    } catch (error) {
        console.error(error);
        alert('Failed to add film. Please try again.');
        }
    }

    return (
        <main>
            <h1>Add Film</h1>

            <p>Use this form to add a new film review to my collection.</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    required
                />

                <label htmlFor="category">Category</label>
                <select
                    id="category"
                    value={category}
                    onChange={event => setCategory(event.target.value)}
                    required
                >
                    <option value="">Select a category</option>
                    <option value="Action">Action</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Drama">Drama</option>
                    <option value="Science Fiction">Science Fiction</option>
                    <option value="Anime">Anime</option>
                    <option value="Horror">Horror</option>
                    <option value="Psychological">Psychological</option>
                    <option value="Animation">Animation</option>
                </select>

                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                    required
                />

                <label htmlFor="releaseYear">Release Year</label>
                <input
                    id="releaseYear"
                    type="number"
                    min="1900"
                    max="2026"
                    value={releaseYear}
                    onChange={event => setReleaseYear(event.target.value)}
                    required
                />

                <label htmlFor="rating">Rating</label>
                <input
                    id="rating"
                    type="number"
                    min="1"
                    max="5"
                    value={rating}
                    onChange={event => setRating(event.target.value)}
                    required
                />

                <label htmlFor="image">Poster Image URL</label>
                <input
                    id="image"
                    type="url"
                    value={image}
                    onChange={event => setImage(event.target.value)}
                    placeholder="Enter poster image URL"
                />

                <button type="submit">Add Film</button>
            </form>
        </main>
    );
}
