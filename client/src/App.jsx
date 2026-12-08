import { useState, useEffect } from 'react';
import { loadItems, addItem, updateItem, deleteItem } from "./api";
import { Routes, Route } from 'react-router';

import Header from './components/Header.jsx';

import Home from './views/Home.jsx';
import About from './views/About.jsx';
import AddItem from './views/AddItem.jsx';

import './App.css';

export default function App() {

    const [items, setItems] = useState([]);

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState('');

    const [selectedCategory, setSelectedCategory] =
        useState('All');

    const [favoriteIds, setFavoriteIds] = useState(() => {
        const saved = localStorage.getItem(
            'favoriteFilmIds'
        );

        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        async function getItems() {
            try {
                const data = await loadItems();
                setItems(data);
            
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Something went wrong with loading the films');
            } finally {
                setIsLoading(false);
            }
        }

        getItems();
    }, []);

   
    async function handleToggleFavorite(itemId) {
    const film = items.find(item => item.id === itemId);

    if (!film) return;

    try {
        const updatedFilm = await updateItem(itemId, {
            favorite: !film.favorite
        });

        setItems(currentItems =>
            currentItems.map(item =>
                item.id === itemId ? updatedFilm : item
            )
        );
    } catch (error) {
        console.error('Error updating favorite:', error);
    }
}


    async function handleAddItem(newItem) {
    try {
        const savedItem = await addItem(newItem);
        setItems(currentItems => [...currentItems, savedItem]);
        return savedItem;
    } catch (error) {
        console.error('Error adding film:', error);
        throw error;
    }
}

async function handleDeleteItem(itemId) {
    try {
        await deleteItem(itemId);

        setItems(currentItems =>
            currentItems.filter(item => item.id !== itemId)
        );
    } catch (error) {
        console.error('Error deleting film:', error);
    }
}

    const filteredItems =
        selectedCategory === 'All'
            ? items
            : items.filter(
                item => item.category === selectedCategory
            );

    return (
    <>
        <Header />

        <Routes>
            <Route
                path="/"
                element={
                    isLoading ? (
                        <p>Loading films...</p>
                    ) : error ? (
                        <p className="error-message">
                            {error}
                        </p>
                    ) : (
                        <Home
                            items={filteredItems}
                            favoriteIds={favoriteIds}
                            onToggleFavorite={handleToggleFavorite}
                            onDelete={handleDeleteItem}
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                        />
                    )
                }
            />

            <Route
                path="/about"
                element={<About />}
            />

            <Route
                path="/add"
                element={
                    <AddItem onAddItem={handleAddItem} />
                }
            />
        </Routes>
    </>
);
}
