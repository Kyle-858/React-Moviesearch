import React, { useEffect} from 'react'
import './MovieInfo.css'
import { useParams } from "react-router"
import { useLocation } from 'react-router-dom'


const MovieInfo = ({ movies }) => {

    //const [movie, setMovie] = useState(null)
    const { id } = useParams()
    const movie = movies.find((movie) => +movie.id === +id);

    

  return (
    <div className="movieinfo__container">
        {movie.backdrop_path == 'null' ? '' : 
        <img className="movieinfo__backdrop" src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`} alt="" />}
        <div className="movieinfo__info">
            <h1 className="movieinfo__title">{movie.title}</h1>
            <div className="movieinfo__block">
                <div className="movieinfo__wrapper">
                    <img className="movieinfo__img" src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt="" />
                </div>
                <div className="movie__stats">
                    <p>{movie.overview}</p>
                    <p><b>Released:</b> {movie.release_date}</p>
                    <p><b>Avg. Rating:</b> {movie.vote_average} / 10 (TMDB.com)</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default MovieInfo
