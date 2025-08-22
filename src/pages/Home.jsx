import React from 'react'

const Home = ({ movies }) => {

  function logMovies() {
        console.log(movies)
      }

  return (
    <div>
      Home
      <button onClick={() => logMovies()}></button>
    </div>
  )
}

export default Home
