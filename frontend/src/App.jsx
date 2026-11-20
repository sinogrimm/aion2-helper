import './App.css';

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Pages
import SkillsReference from './pages/SkillsReference';
import Gear from './pages/Gear';
import Login from './pages/Login';


// Components
import Navigation from './components/Navigation';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <>
            <Navigation isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>
            <Routes>
                <Route path="/" element={<SkillsReference />} />
                <Route path="/gear" element={<Gear />} />
                <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn}/>}/>
            </Routes>
        </>
    );

} export default App;