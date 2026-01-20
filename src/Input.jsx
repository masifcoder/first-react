

import Button from "./Button.jsx"; 


function Input() {

    return (
        <>
            <form method="get" action="./register.php">
                <input type="text" placeholder="your name" />
                <Button />
            </form>

        </>
    )
}

export default Input;