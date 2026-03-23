import React, { useState, useEffect } from "react";
import PhotoContainer from "../components/PhotoContainer";
import LinearTimer from "../components/LinearTimer";
import type { Photo } from "../types/photo";
import { useNavigate } from "react-router-dom";
import CustomButton from "../components/CustomButton";
import { useSearchParams } from "react-router-dom"; //Pour refresh la page

export default function CarouselPage() {
  const [allPhotos, setAllPhotos] = useState<Photo[]>([]);
  const [remainingPhotos, setRemainingPhotos] = useState<Photo[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const t = searchParams.get("t");
  const SERVER_URL = import.meta.env.VITE_SERVER_URL

  const handleNextPhoto = () => {
    if(remainingPhotos.length === 0) {
      setIsTimerRunning(false);
      return;
    }

    setIndex(i => (i + 1) % remainingPhotos.length);
  }
  
  const handleCorrectAnswer = () => {
    setScore(s => s + 1);

    setRemainingPhotos(photos => {
      const newPhotos = photos.filter((_, i) => i !== index);
      
      // Ajuste l'index si nécessaire
      if (newPhotos.length === 0) {
        setIsTimerRunning(false);
      } else {
        setIndex(i => i >= newPhotos.length ? 0 : i);
      }
      
      console.log("Photos restantes :", newPhotos.length);
      return newPhotos;
    });
  };

  useEffect(() => {
    fetch(`${SERVER_URL}/carousel/images`)
      .then(res => {
        if (!res.ok) throw new Error("Erreur serveur");
        return res.json();
      })
      .then(data => {
        setRemainingPhotos(data);
        setAllPhotos(data);
        console.log("Photos chargées :", data.length);
        console.log(data);
      })
      .catch(console.error);
  }, [t]); // Fetch à chaque nouvelle valeur de t

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isTimerRunning) return;

      console.log("Key pressed:", e.code);

      if (e.code === "Space") {
        console.log("On enlève la photo courante");
        handleCorrectAnswer();
      } else {
        // handleNextPhoto() seulement si ce n'est PAS Space
        handleNextPhoto();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [remainingPhotos, index, isTimerRunning, score]); // Dépendances complètes

  useEffect(() => {
    console.log("Photo courante :", remainingPhotos[index]);
  }, [remainingPhotos, index]);

  return (
    <div>
      <CustomButton 
        label="Retour au menu"
        onClick={() => navigate("/carousel-selection")}
      >
      </CustomButton>

      {isTimerRunning && remainingPhotos[index] && (
        <PhotoContainer photo={remainingPhotos[index]} />
      )}

      {!isTimerRunning && <h2>Score final : {score}</h2>}

      <LinearTimer 
        seconds={30} 
        onComplete={() => {setIsTimerRunning(false)}} />
        
      {isTimerRunning && <h2>Score : {score}/{allPhotos.length}</h2>}
    </div>
  );
}