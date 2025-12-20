import React from "react";

const Joke = (props) => {
    return (
        <>
            {props.setup && <h1>Setup: {props.setup}</h1>}
            <p>Punchline: {props.punchLine} </p>
            <hr />
        </>
    )
}

export default Joke;