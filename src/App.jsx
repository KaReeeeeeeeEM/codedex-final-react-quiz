import {Routes, Route} from 'react-router-dom'
import UserForm from "./components/UserForm.jsx";
import Question from "./components/Question.jsx";
import Results from "./components/Results.jsx";
import { useState, useEffect } from "react";
import "./styles.css";
import {Header} from "./components/Header.jsx";

function App() {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userName, setUserName] = useState("");
    const [answers, setAnswers] = useState([]);
    const [element, setElement] = useState(null);
    const [artwork, setArtwork] = useState(null);


    const questions = [{
        question: "What's your favorite color?", options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
    },];

    const keywords = {
        Fire: "fire", Water: "water", Earth: "earth", Air: "air",
    };


    const elements = {
        "Red 🔴": "Fire", "Blue 🔵": "Water", "Green 🟢": "Earth", "Yellow 🟡": "Air", // Continue mapping all your possible options to a keyword
    };

    function handleAnswer(answer) {
        setAnswers([...answers, answer]);
        setCurrentQuestionIndex(currentQuestionIndex + 1);
    };

    function handleUserFormSubmit(name) {
        setUserName(name);
    };

    function determineElement(answers) {
        const counts = {};
        answers.forEach(function (answer) {
            const element = elements[answer];
            counts[element] = (counts[element] || 0) + 1;
        });
        return Object.keys(counts).reduce(function (a, b) {
            return counts[a] > counts[b] ? a : b
        });
    };

    const fetchArtwork = async () => {
        try{
            const objectID = Math.floor(Math.random() * 1000);
            const url = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`
            const response = await fetch(url);
            const data = await response.json();

            console.log(data);

            if (response.status === 200) {
                setArtwork({
                    title: data?.title,
                    primaryImage: data?.primaryImage,
                    artistDisplayName: data?.artistDisplayName,
                    objectDate: data?.objectDate,
                })
            }
        } catch(e) {
            console.log("Error fetching artwork", e);
        }
    }

    useEffect(function () {
        if (currentQuestionIndex === questions.length) {
            const selectedElement = determineElement(answers);
            setElement(selectedElement);
            fetchArtwork(keywords[selectedElement]);
        }
    }, [currentQuestionIndex]);


    return (<>
        <Header />
        <Routes>
            <Route path="/" element={<UserForm onSubmit={handleUserFormSubmit}/>}/>
            <Route
                path="/quiz"
                element={currentQuestionIndex < questions.length ? (
                    <Question question={questions[currentQuestionIndex].question}
                              options={questions[currentQuestionIndex].options} onAnswer={handleAnswer}/>) : (
                    <Results element={element} artwork={artwork}/>)}
            />
        </Routes>
    </>)
}

export default App
