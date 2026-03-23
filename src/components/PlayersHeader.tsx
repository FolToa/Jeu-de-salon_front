import { useContext } from "react";
import { PlayerContext } from "../contexts/PlayerContext";
import PlayerCard from "./PlayerCard";
import { Link, useNavigate } from "react-router-dom";

const PlayersHeader = () => {
  /*const players = useContext(PlayerContext);
  console.log("PlayersHeader players =", players, typeof players);
  const listPlayersItem = players.map((player) => (
    <PlayerCard key={player.id} player={player} />
  ));

  return (
    <div className="players-header">
      {listPlayersItem}
    </div>
  );*/
  const navigate = useNavigate();

  return (
    <header style={{ 
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      display: "flex", 
      alignItems: "center", 
      padding: "0 1rem",
      height: "60px",
      backgroundColor: "white",
      zIndex: 100
     }}>
      <Link to="/">🏠 Accueil</Link>
      <span style={{ margin: "0 auto" }}></span>  {/* centre */}
      <button></button>                           {/* droite */}
    </header>
  );
};
export default PlayersHeader;