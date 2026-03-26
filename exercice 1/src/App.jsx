import React, { useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);

  function scoreBar(event) {
    let result = event.target.value;
    let newScore = Number(result);

    if (newScore < 0) {
      newScore = 0;
    }
    if (newScore > 10) {
      newScore = 10;
    }
    setScore(newScore);
  }

  
  const getScoreBarStyle = () => {
    // 1- Compute width
    const scoreWidth = `${score * 10}%`;

    // 2- Compute color (optional)
    let scoreColor = `#f3bc47`
    if (score <= 3){
      scoreColor = "red"
    } else if ( score <= 6){
      scoreColor = "orange"
    } else if (score <= 9){
      scoreColor = "lime"
    } else {
      scoreColor = "lightgreen"
    }

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input
          onChange={scoreBar}
          defaultValue="0"
          type="number"
          min="0"
          max="10"
        ></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );
}
