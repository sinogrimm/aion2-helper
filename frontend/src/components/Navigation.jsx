import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Navigation({ isLoggedIn, setIsLoggedIn }) {
    const navigate = useNavigate();



    return (
      
        <nav className="navbar">
            <div className="logo">
                AION2 Helper
            </div>
            <div className="links">
                <a href="/">Skills</a>
                <a href="/gear">Gear</a>
                <button id="login-button" onClick={() => {
                    if (isLoggedIn) { setIsLoggedIn(false); }
                    else { navigate('/login'); }
                }}>{isLoggedIn ? 'Log Out' : 'Log In'}</button>
            </div>
        </nav>            

    )
} export default Navigation;