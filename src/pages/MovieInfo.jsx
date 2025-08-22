import React from 'react'
import './MovieInfo.css'
import { useParams } from "react-router";


const MovieInfo = ({ movies }) => {

    const { id } = useParams()
    const movie = movies.find((movie) => +movie.id === +id);

  return (
    <div className="movieinfo__container">
        {/* <img src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`} alt="" /> */}
        <h1 className="movieinfo__title">{movie.title}</h1>
        <div className="movieinfo__block">
            <div className="movieinfo__wrapper">
                <img className="movieinfo__img" src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt="" />
            </div>
            <div className="movie__stats">
                <p>{movie.overview}</p>
                <p><b>Avg. Rating:</b> {movie.vote_average} / 10 (TMDB.com)</p>
                
            </div>
        </div>
    </div>
  )
}

export default MovieInfo
