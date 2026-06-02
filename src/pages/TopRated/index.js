import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'

const API_KEY = 'YOUR_TMDB_API_KEY_HERE'

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    const fetchMovies = async () => {
      // NOTE: Using the top_rated endpoint
      const url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`
      const response = await fetch(url)
      const data = await response.json()
      setMovies(data.results)
      setTotalPages(data.total_pages)
    }

    fetchMovies()
  }, [page])

  return (
    <div className="page-container">
      <h1>Top Rated</h1>
      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {totalPages > 0 && (
        <div className="pagination">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>
          <span>
            {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default TopRated
