const backendURL = import.meta.env.VITE_BACKEND_URL;

/**
 * 
 * @param {*} tags list of strings
 * @param {*} skills list of skill objects
 */
const getFilteredSkills = async (tags, displayedSkills) => {
    const skills = displayedSkills;
    //console.log(skills);

    const response = await fetch(`${backendURL}/filter`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            'category': 'tag',
            'options': tags,
            'items': skills
        })
    });

    const {items} = await response.json();
    return items;
    
}

/**
 * Sends POST request to encrypt given username and password.
 * @param {*} username string
 * @param {*} password string
 */
const encryptAccountInfo = async (username, password) => {

    const response = await fetch(`${backendURL}/secure`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            'procedure': 'encrypt-only',
            'username': username,
            'password': password
        })
    });

    const encryptedInfo = await response.json();
    //console.log(encryptedInfo);
    return encryptedInfo;
    
}

export { getFilteredSkills, encryptAccountInfo }
