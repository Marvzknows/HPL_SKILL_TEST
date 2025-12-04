import { useState } from "react";
import "./App.css";
import Options from "./components/Options";

type QuestionT = {
  question: string;
  options: string[];
  answer: string;
};

function App() {
  const [questions, _setQuestions] = useState<QuestionT[]>([
    {
      question:
        "What hook is used for managing state in functional components?",
      options: ["useEffect", "useState", "useMemo", "useCallback"],
      answer: "useState",
    },
    {
      question: "What prop is required when rendering lists in React?",
      options: ["className", "id", "ref", "key"],
      answer: "key",
    },
  ]);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [page, setPage] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleClickAnswer = (answer: string) => {
    if (!answer.trim()) return;
    setSelectedAnswer(answer);
  };

  const handleOnSubmit = () => {
    if (!selectedAnswer.trim()) {
      alert("Please select an answer");
      return;
    }

    const correctAnswer = questions[page].answer;
    if (correctAnswer === selectedAnswer) {
      alert("YOUR ANSWER IS CORRECT : " + selectedAnswer);
      setScore((prev) => prev + 1);
      setSelectedAnswer("");
      if (page + 1 === questions.length) {
        setShowScore(true);
        return;
      }
      setPage((prev) => prev + 1);
    } else {
      alert("YOUR ANSWER IS INCORRECT");
      setSelectedAnswer("");
      if (page + 1 === questions.length) {
        setShowScore(true);
        return;
      }
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="bg-slate-200 w-screen min-h-screen p-2 flex justify-center items-center">
      {showScore ? (
        <div className="border p-2 text-center">
          <p>YOUR SCORE IS</p>
          <p>
            {score} / {questions.length}
          </p>
        </div>
      ) : (
        <div className="w-[500px] border rounded p-3 flex flex-col gap-2 bg-white shadow">
          <div className="border-b p-2 flex justify-between my-2">
            <p>Quiz app</p>
            <p>
              Page {page + 1} / {questions.length}
            </p>
          </div>

          <div className="border border-red-500 p-1.5 font-bold rounded">
            {questions[page].question}
          </div>

          {/* Options */}
          {questions[page].options.map((opt) => (
            <Options
              key={opt}
              handleClick={() => handleClickAnswer(opt)}
              isSelectedAnswer={selectedAnswer === opt}
              optionsName={opt}
            />
          ))}

          <button
            onClick={handleOnSubmit}
            className="bg-blue-600 text-white rounded p-2.5 cursor-pointer hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
