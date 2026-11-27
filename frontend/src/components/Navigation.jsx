import { useNavigate } from 'react-router-dom';

function Navigation({ isLoggedIn, setIsLoggedIn, setUser }) {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div className="logo">
                AION2 Helper
            </div>
            <div className="links">
                <button id="login-button" onClick={() => {
                    if (isLoggedIn) {
                        setIsLoggedIn(false);
                        setUser('');
                    }
                    else { navigate('/login'); }
                }}>{isLoggedIn ? 'Log Out' : 'Log In'}</button>
            </div>
        </nav>            
    )

} export default Navigation;