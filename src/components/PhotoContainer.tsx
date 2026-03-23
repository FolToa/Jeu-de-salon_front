import React from "react";
import "../styles/PhotoContainer.css";
import type {Photo} from "../types/photo.ts";

type PhotoContainerProps = {
    photo: Photo;
}

export default function PhotoContainer({ photo } : PhotoContainerProps) {
  // Enlève le "/" initial si présent
  const imageUrl = 'assets/' +photo.url;
  console.log("Affichage de l'image :", imageUrl);
  return (
    <div className="photo-container">
      <div className="photo-frame">
        <img
          src={imageUrl}
          alt="Photo à deviner"
          className="photo"
        />
      </div>
    </div>
  );
}
