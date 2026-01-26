import { useState } from "react";



function LoginForm( ) {

    const [email, setEmail] = useState("");
    const [pwd, setPwd]     = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(email, pwd);
    }

    return(
        <>
        <form onSubmit={ handleSubmit } >
            <input type="text"
                placeholder="email address"
                value={email}
                onChange={ (e) =>  setEmail(e.target.value) }
            /> 
            <br />
            <input type="password"
                placeholder="your password"
                value={pwd}
                onChange={ (e) => setPwd(e.target.value) }
                />
                <br />
                <button>Login</button>
        </form>
        </>
    )
}

export default LoginForm;