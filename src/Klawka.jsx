import React, { useState } from "react";

function Klawiatura({ text, setText, onEnter }) {
  const [caps, setCaps] = useState(false);
  const [shift, setShift] = useState(false);

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const numbers = "0123456789".split("");

  const specials = {
    "1": "!",
    "2": "@",
    "3": "#",
    "4": "$",
    "5": "%",
    "6": "^",
    "7": "&",
    "8": "*",
    "9": "(",
    "0": ")"
  };

   
  const handleClick = (char) => {
    let output = char;

    
    if (shift) {
      
      if (specials[char]) {
        output = specials[char];
      } else {
        
        output = char.toUpperCase();
      }
      
      setShift(false);
    }

    
    else if (caps) {
      output = char.toUpperCase();
    }

    
    setText(text + output);
  };

  return (
    <div className="keyboard">
      
    
      <div className="row">
        {letters.slice(0, 10).map((l) => (
          <button key={l} onClick={() => handleClick(l.toLowerCase())}>
            {caps || shift ? l : l.toLowerCase()}
          </button>
        ))}
      </div>

   
      <div className="row">
        {letters.slice(10, 19).map((l) => (
          <button key={l} onClick={() => handleClick(l.toLowerCase())}>
            {caps || shift ? l : l.toLowerCase()}
          </button>
        ))}
      </div>

     
      <div className="row">
        {letters.slice(19).map((l) => (
          <button key={l} onClick={() => handleClick(l.toLowerCase())}>
            {caps || shift ? l : l.toLowerCase()}
          </button>
        ))}
      </div>

 
      <div className="row">
        {numbers.map((n) => (
          <button key={n} onClick={() => handleClick(n)}>
          
            {shift && specials[n] ? specials[n] : n}
          </button>
        ))}
      </div>

     
      <div className="row bottom">

    
        <button className="wide" onClick={() => setCaps((c) => !c)}>
          CapsLock {caps ? "✓" : ""}
        </button>

     
        <button className="wide" onClick={() => setShift(true)}>
          Shift
        </button>

   
        <button className="wide" onClick={onEnter}>
          Enter
        </button>

     
        <button className="wide" onClick={() => setText(text.slice(0, -1))}>
          Backspace
        </button>

      </div>
    </div>
  );
}

export default Klawiatura;