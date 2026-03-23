import { createContext, useEffect, useState } from "react";
import { socket } from "../socket";
import type { Player } from "../types/player";
import { PlayerContext } from "../contexts/PlayerContext";

export const PlayerProvider = ({ children }) => {
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    socket.emit("requestPlayerList");

    socket.on("updatePlayerList", (players: Player[]) => {
      console.log("Received updated player list:", players);
      const playersArray = Object.values(players);

      setPlayers(playersArray);
    });
    return () => socket.off("updatePlayerList");
  }, []);

  return (
    <PlayerContext.Provider value={players}>
      {children}
    </PlayerContext.Provider>
  );
};