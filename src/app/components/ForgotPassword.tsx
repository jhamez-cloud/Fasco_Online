import React, {useContext} from 'react';
import {StateContext} from "@/Context/StateContext";
import forgotPassword from "@/app/components/ForgotPassword";

const ForgotPassword = () => {

    const context = useContext(StateContext);
    if(!context){
        throw new Error("Provide a valid context");
    }

    const{setSignIn,forgotPassword,setForgotPassword,setConfirmResetPassword} = context;

    return (
        <div className={`w-full h-full pt-16 flex flex-col items-center space-y-4`}>
            <h1 className={`w-full text-left text-lg font-semibold`}>Forgot Password</h1>
            <form action="" className={`w-full grid grid-cols-2 grid-rows-2 gap-4`}>
                <input
                    type="text"
                    placeholder="First Name"
                    className={`col-span-1 h-[50px] border-b-2 border-gray-400 focus:outline-0`}
                />
                <input
                    type="text"
                    placeholder="Last Name"
                    className={`col-span-1 h-[50px] border-b-2 border-gray-400 focus:outline-0`}
                />
                <input
                    type="email"
                    placeholder="Email Address"
                    className={`col-span-1 h-[50px] border-b-2 border-gray-400 focus:outline-0`}
                    required={true}
                />
                <input
                    type="tel"
                    placeholder="Phone Number"
                    className={`col-span-1 h-[50px] border-b-2 border-gray-400 focus:outline-0`}
                    required={true}
                />
            </form>
            <button className={`w-[90%] p-2 text-white bg-black rounded-md`} onClick={()=>{
                setForgotPassword(false);
                setConfirmResetPassword(true);
            }}>
                Get Confirmation Code
            </button>
            <p>
                Already have an account?<span className={`text-blue-500 ml-1 cursor-pointer`} onClick={()=>{
                    if(forgotPassword){
                        setForgotPassword(false);
                        setSignIn(true);
                    }
            }}>Sign In</span>
            </p>
        </div>
    );
};

export default ForgotPassword;