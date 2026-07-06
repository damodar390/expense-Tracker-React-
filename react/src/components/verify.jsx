import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";
import { toast } from "react-toastify";

function Verify() {

    const navigate = useNavigate();

    const [currentQuestion, setCurrentQuestion] = useState({});
    const [userAnswer, setUserAnswer] = useState("");

    useEffect(() => {

        const user = localStorage.getItem("loggedInUser");

        if (!user) {
            navigate("/");
            return;
        }

        loadQuestion();

    }, []);

    function loadQuestion() {

        const random =
            Math.floor(Math.random() * questions.length);

        setCurrentQuestion(questions[random]);

        setUserAnswer("");
    }

    function verifyAnswer(e) {

        e.preventDefault();

        const answer =
            userAnswer
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "");

        const correct =
            currentQuestion.answer
                .toLowerCase()
                .replace(/\s+/g, "");

        if (answer === correct) {

            localStorage.setItem("verified", "true");

            toast.success("Verification Successful!");

            navigate("/dashboard");

        } else {

            toast.error("Wrong Answer! Try Again");

            loadQuestion();

        }

    }

    return (

        <div className="login-container">

            <div className="card auth-card shadow">

                <h2 className="text-center mb-4">

                    Human Verification

                </h2>

                <div className="alert alert-primary">

                    {currentQuestion.question}

                </div>

                <form onSubmit={verifyAnswer}>

                    <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Enter Answer"
                        value={userAnswer}
                        onChange={(e)=>setUserAnswer(e.target.value)}
                        required
                    />

                    <button className="btn btn-success w-100">

                        Verify

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Verify;