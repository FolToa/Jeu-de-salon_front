import { Outlet, useLocation } from "react-router-dom";
import PlayersHeader from "../components/PlayersHeader";

export default function GameLayout() {
  const location = useLocation();
  const isHost = location.pathname === "/host";

  return (
    <div>
      {!isHost && <PlayersHeader />}
      <div style={{ paddingTop: "60px" }}>
        <Outlet />
      </div>
    </div>
  );
}