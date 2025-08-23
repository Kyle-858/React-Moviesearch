import React, { useEffect, useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import movies_img from '../assets/movies_img.jpg'
import './Results.css'
import axios from 'axios'

const Results = ({ movies, setMovies }) => {

    
    const [searchParams, setSearchParams] = useSearchParams()
    const query = searchParams.get('query')
    const navigate = useNavigate()
    const [inputQuery, setInputQuery] = useState(query || '')
    const handleSubmit = (e) => {
      e.preventDefault()
      if (inputQuery.trim()) {
          navigate(`/results?query=${encodeURIComponent(inputQuery)}`)
    }}

    useEffect(() => {
        if (query) {
            console.log('fetching search results')
            fetchSearchResults(query)
        } else {
            console.log("fetching popular movies")
            fetchMovies()
        }
    }, [query])

    function filterMovies(e) {
        console.log('Filtering movies by', e.target.value)
    }

    const fetchSearchResults = async (query) => {
    try {
      const res = await axios.get(`https://api.themoviedb.org/3/search/movie?query=${query}`, {
        params: {
          api_key: import.meta.env.VITE_TMBD_API_KEY,
          query,
          language: 'en-US',
        },
      });
      const sorted = res.data.results.sort((a, b) => b.popularity - a.popularity);
      setMovies(sorted);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };


    async function fetchMovies(inputQuery) {
        console.log(inputQuery)
        try {
            const res = await axios.get(`https://api.themoviedb.org/3/search/movie?query=${inputQuery}`, 
                {params: {
                    api_key: import.meta.env.VITE_TMBD_API_KEY,
                    language: 'en-US',
                    page: 1
                }}
            )
            console.log('Results:', res.data.results)
            setMovies(res.data.results)
        } catch (error) {
              console.error('Error searching movies', error)
          }
      }

  return (
    <div className="results__container">
        <div className="banner">
            <img src={movies_img} alt="" className="banner__img"/>
            <div className="banner__background"></div>
            <h1 className="title">MOVIE SEARCHER</h1>
        </div>
        <section id="search">
            <div className="row">
                <form id="search__form" onSubmit={handleSubmit}>
                    <input type="text" 
                        id="movie__input" 
                        value={inputQuery}
                        onChange={(e) => setInputQuery(e.target.value)}
                        placeholder="Search for a movie..." 
                        required/>
                    <button className="search__btn" type="submit"><i class="fa-solid fa-magnifying-glass"></i></button>
                </form>
                <select defaultValue={""} id="filter" onChange={(e) => filterMovies(e)} className="movie__filter">
                    <option value="" disabled>Sort</option>
                    <option value="NEWEST">Newest</option>
                    <option value="OLDEST">Oldest</option>
                    <option value="OLDEST">popular</option>
                </select>
            </div>
        </section>
        <section id="movies">
            <div className="container">
                <div className="row">
                    <div className="movies__list">
                        {Array.isArray(movies) ? (
                            movies.map(movie => (
                                <Link to={`/results/${movie.id}`} key={movie.id} className="movie__card">
                                <div className="card__img--wrapper">
                                    <img
                                    className="movie__card--img"
                                    src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                                    alt={movie.title || "Movie poster"}
                                    />
                                </div>
                                <p className="movie__card--title">{movie.title.length > 40 ? movie.title.slice(0, 40) + '...' : movie.title}</p>
                                </Link>
                            ))
                            ) : (
                            <p>Loading movies...</p>
                            )}
                    </div>
                </div>
            </div>
        </section>
    </div>
    )
}

export default Results
