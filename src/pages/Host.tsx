import { useEffect, useState } from "react"
import { QRCodeCanvas } from "qrcode.react"
import { CustomDropdown } from "../components/dropdown";
import { useNavigate } from "react-router-dom"
import { socket } from "../socket"
import { simplifyString 

} from "../utils/simplifyString";
import { Toaster } from "react-hot-toast";
import type { Player } from "../types/player";
import PlayerCard from "../components/PlayerCard";
import CustomButton from "../components/CustomButton";

export default function Host() {
  const [joinUrl, setJoinUrl] = useState("")
  const [isInGame, setIsInGame] = useState(false)
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [listPlayers, setListPlayers] = useState<Array<Player>>([])
  const SERVER_URL = import.meta.env.VITE_SERVER_URL
  const navigate = useNavigate()
  const modeRoutes: Record<string, string> = {
    "Quizz": "/quizz",
    "Sondage": "/survey-selection",
    "Blind Test": "/blind-test",
    "Carousel": "/carousel-selection",
    "Aléatoire": "/random"
  };

  const startGame = () => {
    if(selectedMode == "" || selectedMode == null) {
      alert("Veuillez sélectionner un mode de jeu avant de lancer la partie.");
      return;
    } 
    socket.emit("startGame")
    setIsInGame(true)
    const route = simplifyString(selectedMode!);
    console.log("Navigating to route:", route);

    navigate(`${modeRoutes[selectedMode!]}`);  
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
    setJoinUrl(`${SERVER_URL}/login`); // Replace with actual IP address

    console.log("Host join URL:", joinUrl);
  }, [])

  return (
    <div>
      <div className="players-list">
        {listPlayers.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>

      <QRCodeCanvas value={joinUrl} size={128} />

      <p>En attente du lancement...</p>
      <CustomButton label="Lancer le jeu" backgroundColor="#007bff" textColor="#ffffff" onClick={startGame} disabled={isInGame}>
      </CustomButton>
      
      <CustomDropdown
        items={['Quizz', 'Sondage', 'Blind Test', 'Carousel', 'Aléatoire']}
        onSelect={(item) => setSelectedMode(item)}
        placeholder="Selectionner un mode de jeu"
      >
        {selectedMode ? selectedMode : "Selectionner un mode de jeu"}
      </CustomDropdown>
    </div>
  )

}
