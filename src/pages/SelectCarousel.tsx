import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import CustomButton from '../components/CustomButton';
import '../styles/SelectCarousel.css';
import { CarouselEnum } from '../enum/CarouselEnum';

export default function SelectCarousel() {
  var [themes, setThemes] = useState<string[]>([]);
  const navigate = useNavigate(); 
  const SERVER_URL = import.meta.env.VITE_SERVER_URL;

  const confirmationPopUp = () => {
    return window.confirm("Êtes-vous sûr de vouloir sélectionner ce thème pour le caroussel ?");
  }

  const handleCreateCarousel = async (theme: String) => {
    try {
      const response = await fetch(`${SERVER_URL}/carousel`, {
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
      console.log("Carousel créé :", data.carouselId);

      return data.carouselId;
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
      await handleCreateCarousel(theme);
      const timestamp = Date.now(); //Pour refresh la page à chaque fois
      navigate(`/carousel?t=${timestamp}`);
    }
  }

  useEffect(() => {
    fetch(`${SERVER_URL}/carousel/themes`)
      .then(res => {
        if (!res.ok) throw new Error("Erreur serveur");
        return res.json();
      })
      .then(data => {
        setThemes(data);
        console.log("Thèmes de caroussel disponibles :", themes);
      })
      .catch(err => {
        console.error("Erreur lors de la récupération des thèmes de caroussel :", err);
      });
  }, [])

  return (
    <div className="select-carousel-page">
      <h1>Sélection du thème du carousel</h1>
      <div className="select-carousel-row">
        {themes.map((theme) => (
          <CustomButton
            label ={CarouselEnum[theme as keyof typeof CarouselEnum] || theme}
            onClick={() => handleThemeSelect(theme)}>
          </CustomButton>
        ))}
      </div>
    </div>
  );
}