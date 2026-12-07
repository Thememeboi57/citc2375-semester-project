import ItemCard from "./ItemCard.jsx";
export default function ItemList({
    items,
    onToggleFavorite,
    onDelete
}) {
    if (items.length === 0) {
        return (
            <p className="no-results">No films found in this category.
            </p>
        );
    }
    return (
        <section className="item-list">
            {items.map(function(item) {
                return (
                    <ItemCard
    key={item.id}
    item={item}
    onToggleFavorite={onToggleFavorite}
    onDelete={onDelete}
/>
                );
            })}
        </section>
    );
}