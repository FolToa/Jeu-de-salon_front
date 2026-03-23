import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomButton from "../components/CustomButton";
import { SurveyEnum } from "../enum/SurveyEnum";

export default function SelectSurvey() {
    var [themes, setThemes] = useState<string[]>([]);
    
    const navigate = useNavigate(); 
    const SERVER_URL = import.meta.env.VITE_SERVER_URL;

    const retrieveThemes = async () => {
        const files = import.meta.glob("/src/data/survey/*.json", { eager: true });

        console.log("Fichiers de sondage trouvés :", Object.keys(files));
        const themesFromFiles = Object.values(files).map((file: any) => {
            const { name } = file;
            return name;
        });

        setThemes(themesFromFiles);
        console.log("Thèmes de sondage disponibles :", themesFromFiles);
    }

    const confirmationPopUp = () => {
        return window.confirm("Êtes-vous sûr de vouloir sélectionner ce thème pour le sondage ?");
    }

    const handleCreateSurvey = async (theme: String) => {
        try {
        const response = await fetch(`${SERVER_URL}/survey`, {
            method: "POST", // POST pour envoyer des données
            headers: {
            "Content-Type": "application/json" // on envoie du JSON
            },
            body: JSON.stringify({ theme }) // l’objet envoyé au serveur
        });

        if (!response.ok) {
            throw new Error("Erreur serveur");
        }

        const data = await response.json(); // récupérer la réponse JSON
        console.log("Sondage créé :", data.surveyId);

        return data.surveyId;
        } catch (error) {
        console.error("Erreur :", error);
        }
    };

    const handleThemeSelect = async (theme: string) => {
        const confirmed = confirmationPopUp();
        if (!confirmed) {
            return;
        } else {
            console.log("Thème sélectionné :", theme)
            //await handleCreateSurvey(theme); A UTILISER POUR LA CONNEXION DB
            const timestamp = Date.now(); //Pour refresh la page à chaque fois
            navigate(`/survey?theme=${theme}`);
        }
    }

    /*useEffect(() => {
        fetch(`${SERVER_URL}/survey/themes`)
        .then(res => {
            if (!res.ok) throw new Error("Erreur serveur");
            return res.json();
        })
        .then(data => {
            setThemes(data);
            console.log("Thèmes de sondage disponibles :", themes);
        })
        .catch(err => {
            console.error("Erreur lors de la récupération des thèmes de sondage :", err);
        });
    }, [])*/

    useEffect(() => {
        retrieveThemes();
    }, [])

    return (
        <div className="select-survey-page">
            <h1>Sélection du thème du sondage</h1>
            <div className="select-survey-row">
                {themes.map((theme) => (
                    <CustomButton
                        label ={SurveyEnum[theme as keyof typeof SurveyEnum] || theme}
                        onClick={() => handleThemeSelect(theme)}>
                    </CustomButton>
                ))}
            </div>
        </div>
    );
}