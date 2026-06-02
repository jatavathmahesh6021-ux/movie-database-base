import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Popular from './pages/Popular'
import TopRated from './pages/TopRated'
import Upcoming from './pages/Upcoming'
import SearchedMovies from './pages/SearchedMovies'
import MovieDetails from './pages/MovieDetails'
import './styles.css'

export default function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Switch>
          <Route exact path="/" component={Popular} />
          <Route exact path="/top-rated" component={TopRated} />
          <Route exact path="/upcoming" component={Upcoming} />
          <Route exact path="/search" component={SearchedMovies} />
          <Route exact path="/movie/:id" component={MovieDetails} />
        </Switch>
      </div>
    </Router>
  )
}
