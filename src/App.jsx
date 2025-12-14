import React, { useState } from "react";
import Klawiatura from "./KLAWKA.jsx";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [chat, setChat] = useState([]);


  const handleEnter = () => {
    if (text.trim() === "") return;

  
    setChat((prev) => [
      ...prev,
      {
        id: Date.now(),
        wartosc: text,  
      },
    ]);

    
    setText("");
  };

  return (
    <div className="container">
      <h1>Wirtualna Klawiatura</h1>

    
      <div className="chatbox">
        {chat.map((msg) => (
          <p key={msg.id} className="message">
            {msg.wartosc}
          </p>
        ))}
      </div>

      
      <input
        className="input-display"
        type="text"
        value={text}
        readOnly
        placeholder="Wpisuj z klawiatury..."
      />

    
      <Klawiatura text={text} setText={setText} onEnter={handleEnter} />
    </div>
  );
}

export default App;