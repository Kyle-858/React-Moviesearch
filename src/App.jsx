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
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

function App() {

  const [movies, setMovies] = useState([])
  const [loading, setLoading ] = useState(false)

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
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Home movies={movies} setMovies={setMovies} loading={loading} setLoading={setLoading}/>}/>
        <Route path="results" element={<Results movies={movies} setMovies={setMovies} loading={loading} setLoading={setLoading}/>}/>
        <Route path="results/:id" element={<MovieInfo movies={movies}/>}/>
      </Routes>
      <Footer /> 
    </Router>
  )
}

export default App
