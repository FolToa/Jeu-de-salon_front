import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import RevealText from "../components/RevealText";

export default function WordMemory() {
    const [displayedWords, setDisplayedWords] = useState<string[]>([]);
    const [revealedWords, setRevealedWords] = useState<string[]>([]);
    
    const initWords = () => {

    }

    useEffect(() => {
        initWords();
    }, []);

    return (
        <div>
             {displayedWords.map((word) => (
                <RevealText key={word} text={word} revealed={}/>
            ))}
        </div>
    );
}