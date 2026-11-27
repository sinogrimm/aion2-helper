import './App.css';

import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';

// Pages
import SkillsReference from './pages/SkillsReference';
import Login from './pages/Login';

// Components
import Navigation from './components/Navigation';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState('');

    return (
        <>
            <Navigation isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} setUser={setUser}/>
            <Routes>
                <Route path="/" element={<SkillsReference user={user}/>} />
                <Route path="/login" element={<Login setUser={setUser} setIsLoggedIn={setIsLoggedIn}/>}/>
            </Routes>
        </>
    );

} export default App;