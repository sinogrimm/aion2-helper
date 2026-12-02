const backendURL = import.meta.env.VITE_BACKEND_URL;

/**
 * 
 * @param {*} tags list of strings
 * @param {*} skills list of skill objects
 */
const getFilteredSkills = async (tags, displayedSkills) => {
    const skills = displayedSkills;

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
const encryptAccount = async (username, password) => {

    const response = await fetch(`${backendURL}/secure`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            'procedure': 'encrypt-only',
            'username': username,
            'password': password
        })
    });

    const encrypted = await response.json();
    return encrypted;
}

/**
 * Sends POST request to check account credentials.
 * @param {*} username encrypted string
 * @param {*} password encrypted string
 */
const checkAccount = async (username, password) => {

    const response = await fetch(`${backendURL}/account`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            'procedure': 'check',
            'username': username,
            'password': password
        })
    });

    const checked = await response.json();
    return checked
}

/**
 * Sends request to relevant microservices for encrypting then checking account data.
 * @param {*} username string
 * @param {*} password string
 */
const loginUser = async (username, password) => {

    const encrypted = await encryptAccount(username, password);
    if (encrypted['status'] != 200) {
        return { status: 500, message: 'Server error.' };
    }

    const checked = await checkAccount(encrypted['username'], encrypted['password']);
    return checked;
    
}

/**
 * Sends request to find skills that match the search word(s).
 * @param {*} search string
 */
const getSearchedSkills = async (searchString, displayedSkills) => {

    const res = await fetch(`${backendURL}/search`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            'data': displayedSkills,
            'search': searchString,
            'field': 'name'
        })
    });

    const {response: {result}} = await res.json();
    return result;
}

export { getFilteredSkills, loginUser, getSearchedSkills }
