import { Mascot } from "../Mascot/Mascot";
import { ThemeToggle } from "../Common/ThemeToggle";
import { useGame } from "../../context/GameContext";
import "./Header.css";

export function Header() {
  const { state } = useGame();

  return (
    <header className="header">
      <div className="header__left">
        <Mascot mood={state.mascotMood} size="small" />
        <h1 className="header__title">Lingo</h1>
      </div>
      <div className="header__right">
        <ThemeToggle />
      </div>
    </header>
  );
}
