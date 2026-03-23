import { useEffect, useState } from "react";
import RevealText from "../components/RevealText";
import { useNavigate, useSearchParams } from "react-router-dom";

interface SurveyData {
    name: string; 
    title: string;
    answers: string[];
}

export default function SurveyPage() {
    const SERVER_URL = import.meta.env.VITE_SERVER_URL;
    const [title, setTitle] = useState("");
    const [answersList, setAnswersList] = useState<string[]>([]);
    const [playerEntry, setPlayerEntry] = useState("");
    const [revealedAnswers, setRevealedAnswers] = useState<string[]>([]);
    const [isSurveyCompleted, setSurveyCompleted] = useState<boolean>(false);   

    const [searchParams] = useSearchParams();
    const surveyTheme = searchParams.get("theme");
        
    const navigate = useNavigate(); 

    const handleAnswerSubmit = () => {
        console.log("Réponse soumise :", playerEntry);
        if (playerEntry.trim() === "") {
            alert("Veuillez entrer une réponse avant de soumettre.");
            return;
        } 
        const match = answersList.find(
            answer => answer.toLowerCase() === playerEntry.toLowerCase().trim()
        );

        if (match) {
            setRevealedAnswers(prev => [...prev, match]); // stocke "Pizza" et non "pIzZa"
            setPlayerEntry("");
        }
    }

    const initSurvey = (theme: any) => {
        const allFiles = import.meta.glob("/src/data/survey/*.json", { eager: true });
    
        const file = allFiles[`/src/data/survey/${theme}.json`] as SurveyData;
        
        if (!file) {
            console.error(`Thème introuvable : ${theme}`);
            return;
        }
        console.log("Fichiers de sondage trouvés :", Object.keys(file));
        
        setTitle(file.title);
        setAnswersList(file.answers);
    }

    //Retrive data from server
    /*useEffect(() => {
        fetch(`${SERVER_URL}/survey`)
            .then(res => {
                if (!res.ok) throw new Error("Erreur serveur");
                return res.json();
            })
            .then(data => {
                console.log("Survey data:", data);
            })
            .catch(err => {
                console.error("Erreur lors de la récupération des données du sondage :", err);
            });
    }, []);*/

    //Local data for testing
    useEffect(() => {
        initSurvey(surveyTheme);
    }, []);

    //Handle key press
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
          console.log("Key pressed:", e.code);
    
          if (e.code === "Enter") {
            handleAnswerSubmit();
          }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [playerEntry, answersList]); // Dépendances complètes

    useEffect(() => {
        if(revealedAnswers.length === answersList.length && answersList.length > 0) {
            setSurveyCompleted(true);
            setTitle("Bravo ! Toutes les réponses ont été révélées !");
            sleep((2000)).then(() => {
                navigate(`/survey-selection`);
            });
        }
    }, [revealedAnswers]); // Dépendance pour les réponses révélées

    function sleep(milliseconds : number) {
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }


    return (
        <div>
        <h1>{title}</h1>
            {
                !isSurveyCompleted ?
                (<div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", margin: "1rem 0" }}>
                        {answersList.map((answer: string, index: number) => (
                            <div key={index} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                <span style={{ fontWeight: 500, minWidth: "24px" }}>{index + 1}.</span>
                                <RevealText 
                                    text={answer} 
                                    revealed={revealedAnswers.includes(answer)} />
                            </div>
                        ))}
                    </div>
                    <input
                        type="text"
                        value={playerEntry}
                        onChange={(e) => setPlayerEntry(e.target.value)}
                        placeholder="Votre réponse"
                    />
                </div>)
            : (<div>

            </div>)}
        </div>
    )
}