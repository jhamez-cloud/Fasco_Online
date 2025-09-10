"use client"

import React, {useContext} from 'react';
import SignIn from "@/app/components/SignIn";
import {StateContext} from "@/Context/StateContext";
import ForgotPassword from "@/app/components/ForgotPassword";
import ConfirmCode from "@/app/components/ConfirmCode";
import NewPassword from "@/app/components/NewPassword";

const Page = () => {

    const context = useContext(StateContext);
    if(!context){
        throw new Error("Provide a valid context");
    }

    const{signIn,signUp,forgotPassword,confirmResetPassword,newPasswordPage} = context;

    return (
        <div className={`w-full h-full p-16`}>
            <div className={`w-full h-full flex border border-gray-400 rounded-lg`}>
                <div className={`w-1/2 h-full bg-[url('/images/signInImage.png')] bg-contain bg-no-repeat rounded-l-md rounded-bl-md`} style={{backgroundSize:'100% 100%'}}></div>
                <div className={`w-1/2 h-full px-24 pt-10 pb-2`}>
                    <h1 className={`w-full h-[10%] text-4xl font-semibold text-gray-900`}>FASCO</h1>

                    <div className={`w-full h-[85%]`}>
                        {
                          signIn?<SignIn/>:forgotPassword?<ForgotPassword/>:confirmResetPassword?<ConfirmCode/>:newPasswordPage?<NewPassword/>:<SignIn/>
                        }
                    </div>

                    <p className={`w-full h-[6%] text-right font-semibold text-gray-900`}>
                        <a href="/">FASCO Terms & Conditions</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Page;