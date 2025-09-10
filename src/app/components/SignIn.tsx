"use client"

import React, {useContext} from 'react';
import {StateContext} from "@/Context/StateContext";
import Link from "next/link";

const SignIn = () => {

    const context = useContext(StateContext);
    if(!context) {
        throw new Error('Invalid context');
    }

    const{signIn,setSignIn,setForgotPassword} = context;

    return (
        <div className={`w-full h-full`}>
                <div className={`w-full h-[32%] pt-6 space-y-3`}>
                    <h1 className={`text-xl font-semibold text-gray-900`}>Sign In To FASCO</h1>
                    <div className={`w-full h-[50px] flex justify-between space-x-8`}>
                        <button className={`border p-1 rounded-md border-blue-500 px-6 flex items-center justify-center space-x-1.5`} style={{boxShadow:'0px 0px 5px rgba(0,0,100,0.5)'}}>
                            <img src="/icons/google.png" alt="google" width={30} height={30} />
                            <p>Sign Up With Google</p>
                        </button>
                        <button className={`border p-1 rounded-md border-blue-500 px-6 flex items-center justify-center space-x-1.5`} style={{boxShadow:'0px 0px 5px rgba(0,0,100,0.5)'}}>
                            <img src="/icons/gmail.png" alt="google" width={30} height={30} />
                            <p>Sign Up With Gmail</p>
                        </button>
                    </div>
                </div>
                <div className={`w-full h-[5%] text-lg text-gray-600 font-bold flex items-center justify-center space-x-1.5`}>
                    <div className={`w-8 h-1 rounded-md bg-gray-600`}></div>
                    <p>OR</p>
                    <div className={`w-8 h-1 rounded-md bg-gray-600`}></div>
                </div>
                <div className={`w-full h-[63%]`}>
                    <form action="" className={`w-full h-[40%] space-y-4`}>
                        <input
                            type="email"
                            placeholder="Email"
                            className={`w-full h-[50px] border-b-2 border-gray-400 focus:outline-0`}
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className={`w-full h-[50px] border-b-2 border-gray-400 focus:outline-0 text-lg`}
                        />
                    </form>
                    <div className={`w-full h-[60%] pt-4 px-8 space-y-3`}>
                        <button className={`w-full h-[40px] cursor-pointer bg-black font-medium text-white rounded-md`}>
                            Sign in
                        </button>
                        <button className={`w-full h-[40px] bg-white font-medium text-blue-500 border border-blue-500 rounded-md`}>
                            <Link href={`/SignUp`}>Register Now</Link>
                        </button>
                        <p
                            className={`text-blue-500 text-right font-semibold cursor-pointer`}
                            onClick={() => {
                                if(signIn) {
                                    setSignIn(false);
                                    setForgotPassword(true);
                                }
                            } }
                        >
                            Forgot Password?
                        </p>
                    </div>
                </div>
        </div>
    );
};

export default SignIn;