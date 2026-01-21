
import EmailInput from "./EmailInput";
import PasswordInput from "./PasswordInput";
import Btn from "./Btn";


function LoginForm() {

    return(
        <>
            <form method="post">
                <EmailInput />
                <PasswordInput />
                <Btn />
            </form>
        </>
    )
}

export default LoginForm;