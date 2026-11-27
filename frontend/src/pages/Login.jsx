import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { loginUser } from '../../api/MsrvAPI';

function Login ({ setUser, setIsLoggedIn }) {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    

    const checkAccount = async (e) => {
        e.preventDefault();
        const loggedIn = await loginUser(username, password)
        
        if (loggedIn['status'] != 200) {
            alert(loggedIn['message']);
        }
        else {
            setIsLoggedIn(true);
            setUser(username);
            navigate('/');
        }
    }

    return (
        <div className='login-page'>
            <h1>Login</h1>
            <form>
                <label htmlFor='username'>Username: </label>
                <input type='text' id='username' onChange={(e) => {setUsername(e.target.value)}}/>
                <br/>
                <label htmlFor='password'>Password: </label>
                <input type='password' id='password' onChange={(e) => {setPassword(e.target.value)}}/>
                <br/>
                <button className='login-button' onClick={checkAccount}>Log In</button>
            </form>
        </div>
    )
} export default Login;