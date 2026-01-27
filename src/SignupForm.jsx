import { useState } from "react";



function SignupForm() {
    // const [name, setName] = useState();
    // const [email, setEmail] = useState();
    // const [password, setPassword] = useState("");
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const handleInput = (e) => {
        console.log(e.target.value);
        console.log(e.target.name)

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // form submit
    const handleSubmit = (e) => {
       e.preventDefault();
        console.log(formData);
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" name="username" onChange={handleInput} placeholder="your name" /> <br />
                <input type="text" name="email" onChange={handleInput} placeholder="your email" /> <br />
                <input type="password" name="password" onChange={handleInput} placeholder="your password" /> <br />
                <button>Register</button>
            </form>
        </>
    )
}

export default SignupForm;