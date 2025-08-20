import "./App.css";
import { HomePage } from "./pages/HomePage";

function App({ className }: { className?: string }) {
  return (
    <div className={`app ${className || ""}`}>
      <HomePage />
    </div>
  );
}

export default App;
