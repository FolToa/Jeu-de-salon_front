import { createContext } from "react";
import type { Player } from "../types/player";

export const PlayerContext = createContext<Player[]>([]);
