import { useParams, useNavigate } from "react-router-dom";
import { useMovieDetails, useToggleFavorite } from "../hooks/useMovies";
import "../styles/Details.css";

export default function Details() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data, isLoading } = useMovieDetails(id);
    const toggleFavorite = useToggleFavorite();

    if (isLoading) return <h2>Loading...</h2>;
    if (!data) return <h2>Movie not found</h2>;

    const movie = data;

    return (
        <div className="details-container">
            <img className="details-poster" src={movie.posterUrl} alt={movie.title} />
            <div className="details-info">
                <h2>{movie.title}</h2>
                <p><b>Year:</b> {movie.releaseYear}</p>
                <p><b>Genre:</b> {movie.genre}</p>
                <p><b>Director:</b> {movie.director}</p>
                <p><b>Rating:</b> {movie.rating}</p>
                <p>{movie.description}</p>
                <button className="fav-btn" onClick={() => toggleFavorite.mutate({ id: movie.id, isFavorite: !movie.isFavorite })}>
                    {movie.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                </button>
                <button onClick={() => navigate("/")}>Back to Home</button>
            </div>
        </div>
    );
}
