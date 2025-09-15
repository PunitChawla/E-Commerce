
import CommonForm from "@/components/common/form"
import { registerformControls } from "@/index";
import { useState } from "react"
import { Link } from "react-router-dom"

const intialState = {
    userName : '',
    email: '',
    password: ''
}
function AuthRegister(){
    const [formData, setFormdata] = useState(intialState);
    function Onsubmit()
    {

    }
    return <div className=" mx-auto w-full max-w-md space-y-6">
        <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Create you Account</h1>
            <p>Already have an account

            <Link to = "/auth/login" className="ml-1 font-medium text-primary hover:underline">Login</Link>
            </p>
        </div>
    <CommonForm 
    formData={formData}
    ButtonText={'Sign Up'}
    formcontrols={registerformControls}
    setFormdata={setFormdata}
    onSubmit={Onsubmit}
    />
    </div>
}
export default AuthRegister