
// import Button from "./Button.jsx";

import kidImage from "./assets/Designer.jpeg";
import EmailInput from "./EmailInput";
import LoginForm from "./LoginForm";
import Product from "./Product";


function App() {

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

  return (
    <>
      <h1 className="heading">hello App </h1>
      {/* <img src={kidImage} width={300} /> */}

      <Product name="Glass" price={60} photo={kidImage} />
      <Product name="Keychan" price={10} photo={kidImage} />

      {/* {
        data.map( (pro) => <Product name={pro.name} price={pro.price} />
        )
      } */}

    </>
  )

}


export default App;