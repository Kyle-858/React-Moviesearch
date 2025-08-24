import React, { useState } from 'react'
import movies_img from '../assets/movies_img.jpg'
import './Home.css'
import { useNavigate } from 'react-router-dom'

const Home = ({ movies, setMovies, loading, setLoading }) => {

  const [query, setQuery ] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    setLoading(true)
      e.preventDefault()
      if (query.trim()) {
          navigate(`/results?query=${encodeURIComponent(query)}`)
    }}

  return (
    <div className="home__container">
      <div className="home__content">
        <img className="home__img" src={movies_img} alt="" />
        <h1 className="home__title">Movie<span className="red__text">Searcher</span></h1>
        <h1 className="home__title--small">Movie<br/><span className="red__text">Searcher</span></h1>
      <form className="home__search" id="search__form" onSubmit={handleSearch}>
          <input type="text" 
              id="movie__input" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a movie..." 
              required/>
          <button className="search__btn" type="submit"><i class="fa-solid fa-magnifying-glass"></i>
          </button>
      </form>
      </div>
    </div>
  )
}

export default Home
