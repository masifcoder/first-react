



function Lights(props) {

    console.log("lights component run")
    return(
        <>
        <h3>Lights Component</h3>
        <button >Lights Switch</button>

        <h2>Light Status in Child: {   (props.isOn == true) ?   "ON": "OFF" } </h2>
        </>
    )

}

export default Lights;