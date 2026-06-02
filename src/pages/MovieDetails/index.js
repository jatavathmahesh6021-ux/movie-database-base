import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'

const API_KEY = 'YOUR_TMDB_API_KEY_HERE'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    // MOVED INSIDE useEffect
    const fetchMovieDetails = async () => {
      const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
      const response = await fetch(url)
      const data = await response.json()
      setMovie(data)
    }

    // MOVED INSIDE useEffect
    const fetchMovieCast = async () => {
      const url = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`
      const response = await fetch(url)
      const data = await response.json()
      setCast(data.cast.slice(0, 12))
    }

    fetchMovieDetails()
    fetchMovieCast()
  }, [id])

  if (!movie) return <div>Loading...</div>

  return (
    <div className="movie-details-page">
      <div className="movie-header">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-info">
          <h2>{movie.title}</h2>
          <p>
            <strong>Rating:</strong> {movie.vote_average}
          </p>
          <p>
            <strong>Duration:</strong> {movie.runtime} mins
          </p>
          <p>
            <strong>Genre:</strong> {movie.genres.map(g => g.name).join(', ')}
          </p>
          <p>
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <h3>Overview</h3>
          <p>{movie.overview}</p>
        </div>
      </div>

      <div className="cast-section">
        <h2>Cast</h2>
        <div className="cast-grid">
          {cast.map(actor => (
            <div key={actor.id} className="cast-card">
              {actor.profile_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                  alt={actor.name}
                />
              ) : (
                <div className="no-image">No Image</div>
              )}
              <p>
                <strong>{actor.name}</strong>
              </p>
              <p>as {actor.character}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MovieDetails
