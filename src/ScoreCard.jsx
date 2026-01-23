


function ScoreCard (props) {


    console.log("score card run")
    return(
        <>
            <h3>Total Score: {props.totalScore}</h3>
            <button onClick={ () => props.setTotalScore(0) }>Plyer is OUT</button>
        </>
    )
}

export default ScoreCard;