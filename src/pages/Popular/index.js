import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'

const API_KEY = 'YOUR_TMDB_API_KEY_HERE'

const Popular = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    const fetchMovies = async () => {
      const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
      const response = await fetch(url)
      const data = await response.json()
      setMovies(data.results)
      setTotalPages(data.total_pages)
    }

    fetchMovies()
  }, [page])

  return (
    <div className='page-container'>
      {/* Ensure this is the ONLY heading on this page */}
      <h1>Popular</h1>

      <div className='movie-grid'>
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {totalPages > 0 && (
        <div className='pagination'>
          <button
            type='button'
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>
          <span>
            {page} of {totalPages}
          </span>
          <button
            type='button'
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

export default Popular
