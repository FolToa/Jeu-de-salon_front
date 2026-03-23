import { useEffect, useState } from "react"
import { socket } from "../socket"
import type { PlayerAnswer, Question } from "../types/question.ts"
import LinearTimer from "../components/LinearTimer.tsx"
import { useNavigate } from "react-router-dom"


type Phase = "QUESTION" | "ANSWER";

export default function Quizz() {
  const [question, setQuestion] = useState<Question | null>(null)
  const [answerList, setAnswerList] = useState<{[key: string]: {pseudo: string, answer: string}}>({})
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState<Phase>("QUESTION");
  const navigate = useNavigate()
  const SERVER_URL = import.meta.env.VITE_SERVER_URL;

  const sendNextQuestion = () => {
    socket.emit("nextQuestion")
  }

  const handleTimerComplete = () => {
    setPhase("ANSWER");

    setTimeout(() => {
      setPhase("QUESTION");
      sendNextQuestion();
    }, 5_000);
  };

  const returnHome = () => {
    // Implémenter la logique pour quitter le quizz et retourner à l'accueil
    socket.emit("returnHome");
    navigate("/host");
  }


  useEffect(() => {
    //A CHANGER LORS DU DÉPLOIEMENT
    /*fetch(`${SERVER_URL}/host/info`)
      .then(res => {
        console.log("Fetched host info response:", res);
        return res.json();
      })
      .then(data => {
        console.log("Fetched host info data:", data);
        setJoinUrl(data.url);
      }).catch(err => {
        console.error("Fetch error:", err);
      });*/
    sendNextQuestion();

    socket.on("answerReceived", (playerAnswer : PlayerAnswer) => {
      console.log("Received answer from player:", playerAnswer)
      setAnswerList((prev) => ({
        ...prev,
        [playerAnswer.playerId]: {
          pseudo: playerAnswer.pseudo,
          answer: playerAnswer.answer
        }
      }))
    })

    socket.on("newQuestion", (newQuestion: Question) => {
      setQuestion(newQuestion);
      setAnswerList({});
      setPhase("QUESTION");
    });


    socket.on("pauseTimer", () => {
      setPaused(true);
    });

    socket.on("resumeTimer", () => {
      setPaused(false);
    });
    
    return () => {
      socket.off("answerReceived")
      socket.off("newQuestion")
      socket.off("pauseTimer")
      socket.off("resumeTimer")
    }
  }, [])

  return (
    <div>
      <button 
        className="bg-white text-purple-600 px-8 py-4 rounded-2xl font-bold text-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
        onClick={() => returnHome()}
      >
        Quitter
      </button>
        
      <h1>{question ? question.text : "En attente d'une question"}</h1>

      {phase === "ANSWER" && (
        <div className="answer-quizz">
          <h2>Réponse correcte :</h2>
          <p>{question?.correctAnswer}</p>
        </div>
      )}
      
      {phase === "QUESTION" && (
        <LinearTimer
          seconds={15}
          paused={paused}
          onComplete={handleTimerComplete}
        />
      )}

      <ul>
        {Object.entries(answerList).map(([playerId, data]) => (
          <li key={playerId}>
            <strong>{data.pseudo}</strong> : {data.answer}
          </li>
        ))}
      </ul>

    </div>
  )

}
