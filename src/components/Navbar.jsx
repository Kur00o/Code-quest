import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, playSound } = useGame();
  const location = useLocation();

  const handleClick = () => {
    playSound('click');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <button 
          className="hamburger"
          onClick={() => {
            setMenuOpen(!menuOpen);
            handleClick();
          }}
        >
          ☰
        </button>

        <div className="nav-title">RPG CODE QUEST</div>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link 
            to="/dashboard" 
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            onClick={handleClick}
          >
            Home
          </Link>
          <Link 
            to="/quests" 
            className={`nav-link ${isActive('/quests') ? 'active' : ''}`}
            onClick={handleClick}
          >
            Quests
          </Link>
          <Link 
            to="/profile" 
            className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
            onClick={handleClick}
          >
            Profile
          </Link>
          <Link 
            to="/leaderboard" 
            className={`nav-link ${isActive('/leaderboard') ? 'active' : ''}`}
            onClick={handleClick}
          >
            Leaderboard
          </Link>
        </div>

        {user && (
          <div className="nav-avatar">
            <div className={`avatar-sprite ${user.avatar}`}></div>
            <span className="username">{user.username}</span>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
