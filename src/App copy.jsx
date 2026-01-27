
import { useState } from "react";
import LoginForm from "./LoginForm";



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
            {/* <LoginForm /> */}
            <input
                type="text"
                placeholder="write your item"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button onClick={addItem}>Add Item</button>
            <hr />

            <ul>
                {
                    items.map( (item) => {
                        return <li>{item}</li>
                    } )
                }
            </ul>

        </>
    )
}

export default App;