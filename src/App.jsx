
import kidImage from "./assets/Designer.jpeg";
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

  const handleNotificaiton = (n1, n2) => {
      console.log(n1 + n2)
  }

  return (
    <>
      <h1 className="heading">hello App </h1>
      <button onClick={ () => { handleNotificaiton(6, 7) } } >Notify</button>

      <Product name="Glass" handleNotificaiton={handleNotificaiton} price={60} photo={kidImage} />
      {/* <Product name="Keychan" price={10} photo={kidImage} /> */}

      {/* {
        data.map( (pro) => <Product name={pro.name} price={pro.price} />
        )
      } */}

    </>
  )

}


export default App;