
function Product(props) {

   // props.pese = 50;

    console.log("product run");

    

    return (
        <div className="productCard">
            <h3>{props.name}</h3>
            {/* <img src={props.photo} width={240} /> */}
            <h5>Price: {props.price}</h5>
            <h3>Total: {props.total}</h3>
            <button onClick={ () => { props.handleNotificaiton(2, 2) } } >Child Notificaiton</button>
        </div>
    )
}

export default Product;