import React, { useEffect, useState } from 'react'
import './MovieInfo.css'
import { useParams } from "react-router"
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import no_image from '../assets/no_image.png'

const MovieInfo = () => {

    const [movie, setMovie] = useState(null)
    const { id } = useParams()
    const navigate = useNavigate()

    
       

    useEffect(() => {
    async function fetchMovie() {
        try {
        const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}`, {
            params: {
            api_key: import.meta.env.VITE_TMBD_API_KEY,
            language: 'en-US',
            },
        });
        setMovie(res.data);
        } catch (error) {
        console.error('Error fetching movie info:', error);
        }
    }

  fetchMovie();
}, [id]);

    if (!movie) {
        return <div className="loading__screen">
            <i class="fa-solid fa-spinner"></i>
        </div>
        
    } else {return (
    <div className="movieinfo__container">
        {movie.backdrop_path === 'null' ? '' : 
        <img className="movieinfo__backdrop" src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`} alt="" />}
        <button className="back__arrow" onClick={() => navigate(-1)}><i class="fa-solid fa-arrow-left"></i></button>
        <div className="movieinfo__info">
            <h1 className="movieinfo__title">{movie.title}</h1>
            <div className="movieinfo__block">
                <div className="movieinfo__wrapper">
                    {movie.poster_path ? <img className="movieinfo__img" src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt="" /> : <img className="movieinfo__img" src={no_image} alt="" />}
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
}}

export default MovieInfo
