import ProductBtn from "./ProductBtn";


function Product(props) {

   // props.pese = 50;

    console.log(props);

    return (
        <div className="productCard">
            <h3>{props.name}</h3>
            <img src={props.photo} width={240} />
            <h5>Price: {props.price}</h5>
            <ProductBtn text="add to cart" amount={props.price} />
            <ProductBtn text="view detail" amount={props.price} />
        </div>
    )
}

export default Product;