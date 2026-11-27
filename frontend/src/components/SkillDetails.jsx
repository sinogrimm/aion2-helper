import { useState, useEffect } from 'react';
import { getSkill, getImage, getLvInfo, getSpecs, getSavedSkill, createSavedSkill, updateSavedSkill } from '../../api/SkillsAPI';

function SkillDetails({ user, skID }) {

    const [skill, setSkill] = useState({});
    const [image, setImage] = useState([]);
    const [level, setLevel] = useState('1');
    const [input, setInput] = useState('');
    const [lvInfo, setLvInfo] = useState([]);
    const [detail, setDetail] = useState('');
    const [specs, setSpecs] = useState([]);
    const [cd, setCd] = useState('');
    const [savedSkID, setSavedSkID] = useState('');


    const cost = [0, 1, 2, 3, 5, 7, 9, 13, 17, 21];

    const fillDescription = (skill, lv, info) => {
        // get level specific numbers for description
        let newValues = info[lv - 1];
        let fillValues = [];
        for (const key of Object.keys(newValues)) {
            if (newValues[key] != null) {
                fillValues.push(newValues[key]);
            }
        }
        // substitute numbers into description
        let sections = skill['detailed_descr'].split("X")
        let detail = [];
        detail.push(sections[0])
        for (let i = 0; i < fillValues.length; ++i) {
            detail.push(<span className='red' key={i}>{fillValues[i]}</span>);
            detail.push(sections[i + 1]);
        }

        setDetail(detail);
    }

    const loadDetails = async() => {
        try {
            if (skID) {
                const skill = await getSkill(skID);
                setSkill(skill);
                setCd(skill['cooldown']);

                const image = getImage(skill['name']);
                setImage(image);

                let displayedLevel = 1;
                if (user) {
                    const saved = await getSavedSkill(user, skID);
                    setSavedSkID(saved['id']);
                    displayedLevel = saved['lv']
                }
                setLevel(displayedLevel);
                setInput(displayedLevel);

                const lvInfo = await getLvInfo(skID);
                setLvInfo(lvInfo);

                fillDescription(skill, displayedLevel, lvInfo);

                const specs = await getSpecs(skID);
                setSpecs(specs);
            }

        } catch (err) {
            console.log(`Failed to load skill details: ${err}`)
        }
    }

    const handleSave = async () => {
        if (!user) {
            alert('Please log in to save.');
        } else {
            if (savedSkID == 0) {
                const message = await createSavedSkill(user, skID, level);
                alert(message);
            } else {
                console.log(savedSkID);
                const message = await updateSavedSkill(savedSkID, level);
                alert(message);
            }
        }
    }

    const changeLevel = (e) => {
        let newLevel = e.target.value;
        if (newLevel < 1) { newLevel = 1; }
        if (newLevel > 10) { newLevel = 10; }
        setLevel(newLevel);
        setInput(newLevel);

        fillDescription(skill, newLevel, lvInfo);
    }

    const changeCooldown = (e, description) => {
        if (description === 'Remove cooldown') {
            if (e.target.checked) {
                setCd(<span className='blue'>0</span>);
            } else {
                setCd(skill['cooldown']);
            }
        } else {
            if (description.length === 12 || description.length === 13) {
                let num = description[1];
                let match = description[0] ;
                if (description.length === 12) {
                    match += description.slice(2);
                }
                if (description.length === 13) {
                    num += description[2];
                    match += description.slice(3)
                }
                if (match === '-s cooldown') {
                    if (e.target.checked) {
                        setCd(<span className='blue'>{skill['cooldown'] - Number(num)}</span>)
                    } else {
                        setCd(skill['cooldown']);
                    }
                }
            }
        }
    }

    useEffect(() => {
        loadDetails();
    }, [skID, user])

    if (skID) {
        return (
        <div className="column">
            <h3>Skill Details</h3>
            <hr/>
            <div className='bar'>
                <img id="skImg" src={image}/>
                <p>{skill['name']}</p>
            </div>
            
            <hr/>
            <div className='levelbar'>
                <div className='bar'>
                    <p className='bartext'>Lv.</p>
                    <input id="lvInput" type="number" value={input}
                        onChange={(e) => {setInput(e.target.value)}}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                changeLevel(e);
                                e.target.blur();
                            }
                        }}
                    />
                    <input
                        type="range" min="1" max="10" step="1" value={level}
                        onChange={changeLevel}
                        />
                </div>
                <div className='bar'>
                    <img className="currency" src="/wisdom_stone.webp"/>
                    <p id="changeable" className='bartext'>{cost[level - 1]}</p>
                </div>
            </div>
            <hr/>
            <p className='details'>{detail}</p>
            <p className='details'>Cooldown: {cd}s</p>
            <hr/>
            <div className='details'>
                {specs.map((spec, index) => (
                    <div key={spec['id']}>
                        <input type='checkbox' id={spec['id']}
                            onChange={(e) => changeCooldown(e, spec['descr'])}
                        />
                        <label htmlFor={spec['id']}>{spec['descr']}</label>
                    </div>
                ))}
            </div>
            <hr/>
            <button onClick={handleSave}>Save</button>

            
        </div>
    )}
    return (
        <div className="column">
            <h3>Skill Details</h3>
            <hr/>
        </div>
    )
}

export default SkillDetails;