import { useNavigate } from "react-router-dom";
import "../styles/MovieCard.css";

export default function MovieCard({ movie, onToggleFavorite }) {
  const navigate = useNavigate();
  return (
    <div className="movie-card">
      <div className="image-container" onClick={() => navigate(`/movie/${movie.id}`)}>
        <img src={movie.posterUrl} alt={movie.title} />
        <div className="overlay">View Details</div>
      </div>
      <h3>{movie.title}</h3>
      <p>{movie.releaseYear} • {movie.genre}</p>
      <p>Rating: {movie.rating}</p>
      <button
        className={movie.isFavorite ? "fav-btn active" : "fav-btn"}
        onClick={() => onToggleFavorite(movie)}
      >
        {movie.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}
