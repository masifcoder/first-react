import { useState } from "react";
import Lights from "./Lights";
import ScoreCard from "./ScoreCard";
import Product from "./Product";


function App() {
  let [totalScore, setTotalScore] = useState(0);
  
  console.log("app run");

  return (
    <>
      <h1>Hello React</h1>
      <div>
        {/* <h2>Total Score: {totalScore}</h2> */}
        {/* <button onClick={() => count++}>+</button> */}
        <button onClick={ () => setTotalScore(totalScore + 1) }>1 Score</button>
        <button onClick={() => setTotalScore(totalScore + 4)}>Chokaaa</button>
        <button onClick={() => setTotalScore(totalScore + 6)}>Chakkaaa</button>
        <hr />
        <ScoreCard setTotalScore={setTotalScore} totalScore={totalScore} />
      </div>
    </>
  )
}

export default App;