
import kidImage from "./assets/Designer.jpeg";
import Product from "./Product";
import {useState} from "react";


function App() {
  const [total, setTotal] = useState(0);


  const data = [
    {
      name: "Logitech Keyboard",
      price: 30
    },
    {
      name: "Mouse",
      price: 40
    },
    {
      name: "Note pad",
      price: 90
    }
  ]

  const handleNotificaiton = (n1, n2) => {
      console.log(n1 + n2)
  }

  // increment
  const handleIncrement = () => {
     if(total < 10) {
      setTotal( total + 1 ) 
     }
  }

  return (
    <>
      <h1 className="heading">hello App {total} </h1>
      <h1>Score: {total}</h1>
      <button onClick={handleIncrement}>increment</button>
      <button onClick={ () => {setTotal(total - 1) } }>Decrement</button>
      {/* <button onClick={ () => { handleNotificaiton(6, 7) } } >Notify</button> */}

      <Product total={total} name="Glass" handleNotificaiton={handleNotificaiton} price={60} photo={kidImage} />
      {/* <Product name="Keychan" price={10} photo={kidImage} /> */}

      {/* {
        data.map( (pro) => <Product name={pro.name} price={pro.price} />
        )
      } */}

    </>
  )

}


export default App;