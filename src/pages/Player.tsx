import { useEffect, useState } from "react"
import { socket } from "../socket"
import type { Question } from "../types/question.ts"

export default function Player() {
  const [question, setQuestion] = useState<Question | null>(null)

  const sendAnswer = (answer: string) => {
    socket.emit("answer", {answer})
  }
  
  useEffect(() => {
    socket.on("newQuestion", (newQuestion: Question) => {
      setQuestion(newQuestion)
    })

    return () => {
      socket.off("newQuestion")
    }
  }, [])

  return (
    <div>
      {
        question === null ? <h2>En attente du démarrage...</h2>
        :
        (
          <div>
            <h1>{question?.text}</h1>
            <button onClick={() => sendAnswer(question?.answers[0] ? question?.answers[0] : "A")}>{question?.answers[0]}</button>
            <button onClick={() => sendAnswer(question?.answers[1] ? question?.answers[1] : "B")}>{question?.answers[1]}</button>
          </div>
        )
      }
    </div>
  )
}
