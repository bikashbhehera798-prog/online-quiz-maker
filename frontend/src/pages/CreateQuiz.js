import axios from "axios";
import { useState } from "react";

function CreateQuiz() {
    const [quizData, setQuizData] = useState({
        title: "",
        questions: []
    });

    const handleCreateQuiz = async () => {
        try {
            const response = await axios.post(
                "http://localhost:5000/api/quizzes",  // ✅ FULL BACKEND URL
                quizData
            );

            console.log("Quiz created:", response.data);
            alert("Quiz created successfully!");
        } catch (err) {
            console.error("Error creating quiz:", err);
            alert("Failed to create quiz");
        }
    };

    return (
        <div>
            <h2>Create Quiz</h2>
            <button onClick={handleCreateQuiz}>Create Quiz</button>
        </div>
    );
}

export default CreateQuiz;
