
import { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";



function App() {

    const [text, setText] = useState("");
    const [items, setItems] = useState([]);

    const addItem = () => {
        //console.log(text);
        
        let newAr = [...items, text];
        setItems(newAr);
        setText("");
    }

    console.log("app rerun")
    return (
        <>
            <h2>List Component</h2>
            <SignupForm />

        </>
    )
}

export default App;