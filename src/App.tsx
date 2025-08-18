import "./App.css";

function HomePage({ className }: { className?: string }) {
  return (
    <div
      className={`min-h-screen bg-gray-100 flex items-center justify-center ${className || ""}`}
    >
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Airdrop</h1>
        <p className="text-lg text-gray-600">Welcome to the Airdrop project</p>
      </div>
    </div>
  );
}

function App({ className }: { className?: string }) {
  return (
    <div className={`app ${className || ""}`}>
      <HomePage />
    </div>
  );
}

export default App;
