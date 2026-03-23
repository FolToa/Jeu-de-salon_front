import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { socket } from "../socket"
import type { Player } from "../types/player"
import { Toaster } from "react-hot-toast";

export default function LoginPlayer() {
  const [pseudo, setPseudo] = useState("")
  const navigate = useNavigate()

  const getPlayerId = () => {
    let id = localStorage.getItem("playerId");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("playerId", id);
    }
    return id;
  }


  const register = () => {
    if (!pseudo.trim()) return

    socket.emit(
      "registerPlayer",
      { pseudo },
      (response: { success: boolean; player?: Player; error?: string }) => {
        if (response.success) {
          console.log("✅ Registered as", response.player);
          // autoriser l’accès au jeu
          navigate("/play");
        } else {
          alert("Échec de l'inscription : " + response.error);
          console.error("❌ Registration failed:", response.error);
          // afficher message d’erreur
        }
      }
    );
  }


  return (
    <div>
      <h1>Se connecter au jeu</h1>

      <input
        type="text"
        placeholder="Entre ton pseudo"
        value={pseudo}
        onChange={(e) => setPseudo(e.target.value)}
      />

      <button onClick={register} disabled={!pseudo.trim()}>
        Je joue
      </button>
    </div>
  )
}