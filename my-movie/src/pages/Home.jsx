import { useMovies, useToggleFavorite } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";
import "../styles/Home.css";

export default function Home() {
    const { data, isLoading } = useMovies();
    const toggleFavorite = useToggleFavorite();

    if (isLoading) return <h2>Loading...</h2>;
    if (!data) return <h2>No movies found</h2>;

    return (
        <div className="grid">
            {data.map(movie => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    onToggleFavorite={(m) => toggleFavorite.mutate({ id: m.id, isFavorite: !m.isFavorite })}
                />
            ))}
        </div>
    );
}
