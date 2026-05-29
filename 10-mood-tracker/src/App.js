import React, { useState } from "react";

function App() {
  const [mood, setMood] = useState("😊");

  return (
    <div>
      <h1>Mood Tracker</h1>
      <h2>{mood}</h2>

      <button onClick={() => setMood("😊")}>Happy</button>
      <button onClick={() => setMood("😢")}>Sad</button>
    </div>
  );
}

export default App;