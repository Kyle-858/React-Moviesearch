import React from 'react'
import './Nav.css'
import nav_logo from '../assets/nav_logo.png'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <nav>
        <img alt="" src={nav_logo}/>
        <ul className="nav__list">
          <Link to="/">
            <li className="nav__list--item">Home</li>
          </Link>
          <Link to="/results">
            <li className="nav__list--item">Popular</li>
          </Link>
        </ul>
        <i className="fa-solid fa-bars"></i>
    </nav>
  )
}

export default Nav
