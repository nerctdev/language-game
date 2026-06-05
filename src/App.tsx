import { GameProvider, useGame } from "./context/GameContext";
import { Header } from "./components/Layout/Header";
import { TopicSelect } from "./components/TopicSelect/TopicSelect";
import { QuizScreen } from "./components/Quiz/QuizScreen";
import { ResultsScreen } from "./components/Results/ResultsScreen";
import "./App.css";

function AppContent() {
  const { state } = useGame();

  const renderScreen = () => {
    switch (state.screen) {
      case "quiz":
        return <QuizScreen />;
      case "results":
        return <ResultsScreen />;
      case "topic-select":
      default:
        return <TopicSelect />;
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="app__main">{renderScreen()}</main>
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
