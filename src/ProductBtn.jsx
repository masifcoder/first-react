

function ProductBtn(props) {

    return(
        <>
        <button className="productBtn">{props.text} price: {props.amount}</button>
        </>
    )
}

export default ProductBtn;