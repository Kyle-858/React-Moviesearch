import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import movies_img from '../assets/movies_img.jpg'
import './Results.css'
import axios from 'axios'

const Results = ({ movies }) => {

    const [query, setQuery] = useState("")

    function filterMovies(e) {
        console.log('Filtering movies by', e.target.value)
    }

  return (
    <div>
        <div className="banner">
            <img src={movies_img} alt="" className="banner__img"/>
            <div className="banner__background"></div>
            <h1 className="title">MOVIE SEARCHER</h1>
        </div>
        <section id="search">
            <div className="row">
                <form id="search__form">
                    <input type="text" 
                        id="movie__input" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search for a movie..." 
                        required/>
                    <button className="search__btn" type="submit"><i class="fa-solid fa-magnifying-glass"></i></button>
                </form>
                <select defaultValue={""} id="filter" onChange={(e) => filterMovies(e)} className="movie__filter">
                    <option value="" disabled>Sort</option>
                    <option value="NEWEST">Newest</option>
                    <option value="OLDEST">Oldest</option>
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
                                <p>{movie.title}</p>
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
