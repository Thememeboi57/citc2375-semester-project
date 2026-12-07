export default function ItemCard({
    item,
    onToggleFavorite,
    onDelete
}) {
    return (
        <article className="item-card">
            {item.image_url && (
                <img
                    src={item.image_url}
                    alt={`Poster for ${item.title}`}
                    className="film-poster"
                />
            )}

            <h2>{item.title}</h2>

            <p>
                <strong>Category:</strong> {item.category}
            </p>

            <p>{item.description}</p>

            <p>
                <strong>Rating:</strong> {item.rating}/5
            </p>

            <p>
                <strong>Release Year:</strong> {item.year}
            </p>
            
           <button onClick={() => onToggleFavorite(item.id)}>
    {item.favorite ? 'Remove Favorite' : 'Add to Favorites'}
</button>
            <button onClick={() => onDelete(item.id)}>
    Delete
</button>
        </article>
    )
}