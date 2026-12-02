import { useState } from 'react';
import SubFilter from './SubFilter';
import { getSearchedSkills } from '../../api/MsrvAPI';

function SkillsList({ tags, tagID, setTagID, skills, setSkills, id, setID, images, options, setOptions, allSkills}) {
    const [pop, setPop] = useState(false);
    const [checked, setChecked] = useState(false);
    const [click, setClick] = useState(0);
    const [hostage, setHostage] = useState(0);
    const [search, setSearch] = useState('');

    const handleSearch = async() => {
        if (search == '') {
            setSkills(allSkills);
        } else {
            const searchedSkills = await getSearchedSkills(search, skills);
            setSkills(searchedSkills);
        }
    }

    return (
        <div className="column">
            <h3>Skills</h3>
            <hr/>
            <div className='searchbar'>
                <input type='text' id='searchbar' onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSearch();
                            e.target.blur();
                        }
                    }}/>
                <button onClick={handleSearch}>Search</button>
            </div>
            <div className="filterbar">
                {tags.map((tag, index) => (
                    <button
                        className={tag['id'] === Number(tagID) ? "selectedFilter" : "filterbutton"}
                        value={tag['id']}
                        key={index}
                        onClick={(e) => {
                            if (tag['id'] === Number(tagID)) {
                                setTagID('');
                            } else {
                                setTagID(e.currentTarget.value);
                            }
                        }}
                    >{tag['name']}</button>
                ))}
                <SubFilter skills={skills} setSkills={setSkills} options={options} setOptions={setOptions} allSkills={allSkills} tagID={tagID}/>
            </div>
            <div className="skillslist">
                <div className={pop ? 'show' : 'hide'} id='alertoverlay'>
                    <p>Changes made will be lost upon deselecting a skill or selecting a different skill. Continue?</p>
                    <input type='checkbox' id='understood'
                        onChange={(e) => {if (e.target.checked) {setChecked(true);}}}
                    />
                    <label htmlFor='understood'>Do not show again.</label>
                    <br/>
                    <button className='popbutton' onClick={(e) => {
                        setID(hostage);
                        setPop(false);
                    }}>OK</button>
                    <button className='popbutton' onClick={(e) => {setPop(false);
                    }}>Cancel</button>
                </div>
                {skills.map((skill, index) => (
                    <button
                        className={skill['id'] === Number(id) ? "selectedSkillcard" : "skillcard"}
                        value={skill['id']}
                        key={index}
                        onClick={(e) => {
                            if (!checked && click > 0) {
                                if (skill['id'] === Number(id)) { setHostage(''); }
                                else { setHostage(e.currentTarget.value); }
                                setPop(true);
                            } else {
                                if (skill['id'] === Number(id)) { setID(''); }
                                else { setID(e.currentTarget.value); }
                            }
                            setClick(click + 1);
                        }}
                    >
                        <img src={images[skill['id']]} className="skillcardImage"/>
                        <div className="skillPreview">
                            <p>{skill['name']}</p>
                            <p>{skill['brief_descr']}</p>
                        </div>
                    </button>
                ))}
            </div>
            

        </div>
    )
}

export default SkillsList;