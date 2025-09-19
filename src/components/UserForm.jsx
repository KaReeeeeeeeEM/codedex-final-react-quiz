import React, { useState, useContext } from 'react';
import { UserContext } from './UserContext';

export default function UserForm() {
    const [inputName, setInputName] = useState('');
    const { setName } = useContext(UserContext);

    function handleSubmit(e) {
        e.preventDefault();
        setName(inputName);  // Set the name in context
        window.history.pushState({}, '', '/quiz');  // Change the URL without reloading the page
        const navEvent = new PopStateEvent('popstate');
        window.dispatchEvent(navEvent);  // Dispatch a navigation event
    }

    const handleChange = (e) => {
        setInputName(e.target.value);
    }

    return (
        <form onSubmit={handleSubmit} className={"w-full"}>
            <input id="name" className="name" placeholder={"Enter your name"} value={inputName} onChange={(e) => handleChange(e)} className={"w-full border border-gray-300"} />
            <button type="submit" className={"bg-neutral-400 my-5"}>Start Quiz</button>
        </form>
    );
}