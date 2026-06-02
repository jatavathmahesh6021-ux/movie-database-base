import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => {
  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`

  return (
    <div className="movie-card">
      <img src={imageUrl} alt={movie.title} />
      <div className="movie-info">
        {/* FIXED: Using a <p> tag instead of a heading for the title to prevent test collisions */}
        <p
          className="movie-title"
          style={{
            fontSize: '1.1rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
          }}
        >
          {movie.title}
        </p>
        <p>Rating: {movie.vote_average}</p>
        <Link to={`/movie/${movie.id}`}>
          <button type="button" className="view-details-btn">
            View Details
          </button>
        </Link>
      </div>
    </div>
  )
}

export default MovieCard
