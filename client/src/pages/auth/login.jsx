
import CommonForm from "@/components/common/form"
import { loginformControls } from "@/index";
import { useState } from "react"
import { Link } from "react-router-dom"

const intialState = {
    email: '',
    password: ''
}
function AuthLogin(){
    const [formData, setFormdata] = useState(intialState);
    function Onsubmit()
    {

    }
    return <div className=" mx-auto w-full max-w-md space-y-6">
        <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Sign in to  your Account</h1>
            <p>Don't have an account

            <Link to = "/auth/register" className="ml-1 font-medium text-primary hover:underline">Sign up</Link>
            </p>
        </div>
    <CommonForm 
    formData={formData}
    ButtonText={'Sign Up'}
    formcontrols={loginformControls}
    setFormdata={setFormdata}
    onSubmit={Onsubmit}
    />
    </div>
}
export default AuthLogin