import { useState } from "react";
import Results from "./results";

function Quiz() {
    const questionBank = [
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Mars", "Jupiter", "Saturn"],
            answer: "Mars",
        },
        {
            question: "Who developed the theory of relativity?",
            options: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Galileo Galilei"],
            answer: "Albert Einstein",
        },
        {
            question: "In which year did the World Wide Web become publicly available?",
            options: ["1983", "1989", "1991", "1995"],
            answer: "1991",
        },
        {
            question: "Which ocean is the largest on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
            answer: "Pacific Ocean",
        },
        {
            question: "What does HTML stand for?",
            options: [
                "HyperText Markup Language",
                "High Transfer Machine Language",
                "Hyperlink and Text Mark Language",
                "Home Tool Markup Language",
            ],
            answer: "HyperText Markup Language",
        },
    ];

    const initialAnswers = [null, null, null];

    const [userAnswers, setUserAnswers] = useState(initialAnswers);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [isQuizFinished, setIsQuizFinished] = useState(false)

    const selectedAnswer = userAnswers[currentQuestion];

    function handleSelectOption(option) {
        const newUserAnswers = [...userAnswers];
        newUserAnswers[currentQuestion] = option;
        setUserAnswers(newUserAnswers);
    }

    function goToNext() {
        if (currentQuestion === questionBank.length - 1) {
            setIsQuizFinished(true)
        } else {
            setCurrentQuestion(currentQuestion + 1);
        }
    }

    function goToPrev() {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }

    }

    function restarQuiz() {
        setUserAnswers(initialAnswers);
        setCurrentQuestion(0);
        setIsQuizFinished(false);
    }

    if (isQuizFinished) {
        return <Results
            userAnswers={userAnswers}
            questionBank={questionBank}
            restarQuiz={restarQuiz}
        />
    }

    return (
        <div>
            <h2>Question {currentQuestion + 1}</h2>
            <p className="question">{questionBank[currentQuestion].question}</p>

            {questionBank[currentQuestion].options.map((option) => (
                <button className={"option" + (selectedAnswer === option ? " selected" : "")}
                    onClick={() => handleSelectOption(option)}>
                    {option}
                </button>
            ))}


            <div className="nav-buttons">

                <button onClick={goToPrev} disabled={currentQuestion === 0}> Previous </button>
                <button onClick={goToNext} disabled={!selectedAnswer}>

                    {currentQuestion === questionBank.length - 1 ? "Finish Quiz" : "Next"}

                </button>

            </div>


        </div>
    )
}

export default Quiz