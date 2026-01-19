import { useMovies, useToggleFavorite } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";
import "../styles/Favourites.css";

export default function Favourites() {
    const { data, isLoading } = useMovies();
    const toggleFavorite = useToggleFavorite();

    if (isLoading) return <h2>Loading...</h2>;
    if (!data) return <h2>No data found</h2>;

    const favs = data.filter(m => m.isFavorite);

    if (!favs.length) return <h2>No favourite added</h2>;

    return (
        <div>
            <h3>{favs.length} movies in your favorites</h3>
            <div className="grid">
                {favs.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onToggleFavorite={(m) => toggleFavorite.mutate({ id: m.id, isFavorite: !m.isFavorite })}
                    />
                ))}
            </div>
        </div>
    );
}