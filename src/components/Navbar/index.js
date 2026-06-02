import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'

const Navbar = () => {
  const [searchInput, setSearchInput] = useState('')
  const history = useHistory()

  const handleSearch = e => {
    e.preventDefault()
    if (searchInput.trim() !== '') {
      history.push(`/search?query=${searchInput}`)
      setSearchInput('')
    }
  }

  return (
    <nav className="navbar">
      {/* FIXED: Wrapped the logo in an h1 heading element */}
      <h1 className="logo">
        <Link to="/" style={{color: 'inherit', textDecoration: 'none'}}>
          movieDB
        </Link>
      </h1>

      <div className="nav-links">
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  )
}

export default Navbar
