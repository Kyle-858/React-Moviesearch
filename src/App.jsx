import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home.jsx'
import Nav from './components/Nav.jsx'
import Results from './pages/Results.jsx'
import MovieInfo from './pages/MovieInfo.jsx'
import axios from 'axios'

function App() {

  const [movies, setMovies] = useState([])

  useEffect(() => {
          async function fetchMovies() {
              try {
                  const res = await axios.get(`https://api.themoviedb.org/3/movie/popular`, 
                      {params: {
                          api_key: import.meta.env.VITE_TMBD_API_KEY,
                          language: 'en-US',
                          page: 1
                      }}
                  )
                  setMovies(res.data.results)
      } catch (error) {
              console.error('Error fetching movies', error)
          }
      }fetchMovies()
      }, [])

      

  return (
    <Router>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home movies={movies}/>}/>
        <Route path="results" element={<Results movies={movies}/>}/>
        <Route path="results/:id" element={<MovieInfo movies={movies}/>}/>
      </Routes>
    </Router>
  )
}

export default App
