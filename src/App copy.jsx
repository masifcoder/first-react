import { useState } from "react";
import Lights from "./Lights";


function App() {
  let [isOn, setIsOn] = useState(false);
  //let count = 0;
  
  const handleUpdate = () => {
    setIsOn(!isOn);
  }

  console.log("app run");

  return (
    <>
      <h1>Hello React</h1>
      <div>
        <h2>Light Status: {   (isOn == true) ?   "ON": "OFF" } </h2>
        {/* <button onClick={() => count++}>+</button> */}
        <button onClick={handleUpdate}>ON/OFF Light</button>
        <hr />
        <Lights isOn={isOn} />
      </div>
    </>
  )
}

export default App;