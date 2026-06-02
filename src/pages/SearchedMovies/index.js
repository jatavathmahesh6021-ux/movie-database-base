import {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import MovieCard from '../../components/MovieCard'

const API_KEY = 'YOUR_TMDB_API_KEY_HERE'

const SearchedMovies = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const location = useLocation()

  const queryParams = new URLSearchParams(location.search)
  const searchQuery = queryParams.get('query')

  useEffect(() => {
    // 1. MOVED INSIDE useEffect to fix the missing dependency warning
    const fetchSearchedMovies = async () => {
      const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${searchQuery}&page=${page}`
      const response = await fetch(url)
      const data = await response.json()
      setMovies(data.results)
      setTotalPages(data.total_pages)
    }

    if (searchQuery) {
      fetchSearchedMovies()
    }
  }, [searchQuery, page])

  return (
    <div className="page-container">
      <h2>Search Results for: {searchQuery}</h2>
      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* 2. ADDED Pagination buttons to fix the 'setPage unused' warning */}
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

export default SearchedMovies
