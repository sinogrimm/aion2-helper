import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { encryptAccountInfo } from '../../api/MsrvAPI';

function Login ({ setIsLoggedIn }) {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    

    const checkAccount = async (e) => {
        e.preventDefault();
        const encryptedData = await encryptAccountInfo(username, password)
        //console.log(encryptedData)
        setIsLoggedIn(true);
        navigate('/gear');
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