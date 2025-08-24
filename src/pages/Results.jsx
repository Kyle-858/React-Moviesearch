import React, { useEffect, useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import movies_img from '../assets/movies_img.jpg'
import './Results.css'
import axios from 'axios'
import no_image from '../assets/no_image.png'

const Results = ({ movies, setMovies, loading, setLoading }) => {

    
    const [searchParams, setSearchParams] = useSearchParams()
    const query = searchParams.get('query')
    const navigate = useNavigate()
    const [sortOption, setSortOption] = useState('')
    const [inputQuery, setInputQuery] = useState(query || '')
    const handleSubmit = (e) => {
      e.preventDefault()
      if (inputQuery.trim()) {
          navigate(`/results?query=${encodeURIComponent(inputQuery)}`)
    }}

    useEffect(() => {
        if (!movies || movies.length === 0) return;

        let sorted = [...movies];

        if (sortOption === 'NEWEST') {
            sorted.sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
        } else if  (sortOption === 'OLDEST') {
            sorted.sort((a, b) => new Date(a.release_date) - new Date(b.release_date))
        } else if (sortOption === 'POPULAR') {
            sorted.sort((a, b) => b.popularity - a.popularity)
        }
        setMovies(sorted)
    }, [sortOption])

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
      setLoading(false)
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };


    const fetchMovies = async () => {
        console.log(inputQuery)
        try {
            const res = await axios.get('https://api.themoviedb.org/3/movie/popular', {
                params: {
                    api_key: import.meta.env.VITE_TMBD_API_KEY,
                    language: 'en-US',
                    page: 1,
                },
            });
            setMovies(res.data.results);
        } catch (error) {
            console.error('Error fetching popular movies:', error);
        }
        };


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
                <select defaultValue={""} id="filter" onChange={(e) => setSortOption(e.target.value)} className="movie__filter">
                    <option value="" disabled>Sort</option>
                    <option value="NEWEST">Newest</option>
                    <option value="OLDEST">Oldest</option>
                    <option value="POPULAR">popular</option>
                </select>
            </div>
        </section>
        <section id="movies">
            <div className="container">
                <div className="row">
                    {loading === true ? 
                    <div className="loading__results">
                        <i class="fa-solid fa-spinner"></i>
                    </div> :
                    <div className="movies__list">
                        {Array.isArray(movies) ? (
                            movies.map(movie => (
                                <Link to={`/results/${movie.id}`} key={movie.id} className="movie__card">
                                <div className="card__img--wrapper">
                                    {movie.poster_path ? 
                                    <img
                                    className="movie__card--img"
                                    src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                                    alt={movie.title || "Movie poster"}
                                    /> : <img className="movie__card--img" src={no_image} alt="" />}
                                </div>
                                <p className="movie__card--title">{movie.title.length > 40 ? movie.title.slice(0, 40) + '...' : movie.title}</p>
                                </Link>
                            ))
                            ) : (
                            <p>Loading movies...</p>
                            )}
                    </div>}
                </div>
            </div>
        </section>
    </div>
    )
}

export default Results
