import React, {useContext} from 'react';
import {StateContext} from "@/Context/StateContext";

const ConfirmCode = () => {

    const context = useContext(StateContext);
    if(!context){
        throw new Error("Provide a valid context");
    }

    const{setSignIn,forgotPassword,setForgotPassword,setConfirmResetPassword,setNewPasswordPage} = context;

    return (
        <div className={`w-full h-full pt-16 flex flex-col items-center space-y-4`}>
            <h1 className={`w-full text-left text-lg font-semibold`}>Enter The Confirmation Code</h1>
            <form action="" className={`w-full mt-8`}>
                <input
                    type="text"
                    placeholder="Confirmation Code"
                    className={`w-full h-[50px] border-b-2 border-gray-400 focus:outline-0`}
                />
            </form>
            <button className={`w-[90%] p-2 text-white bg-black rounded-md`} onClick={()=>{
                setConfirmResetPassword(false);
                setNewPasswordPage(true);
            }}>
                Send Confirmation Code
            </button>
            <p>
                Didn't Receive Confirmation Code?<span className={`text-blue-500 ml-1 cursor-pointer`} onClick={()=>{
                if(forgotPassword){
                    setForgotPassword(false);
                    setSignIn(true);
                }
            }}>Resend Now</span>
            </p>
        </div>
    );
};

export default ConfirmCode;