"use client"

import React from 'react';
import {useContext} from "react";
import {useRouter} from "next/navigation";
import {StateContext} from "@/Context/StateContext";
import Link from "next/link";

const Page = () => {

    const Router = useRouter();
    const context = useContext(StateContext);
    if(!context){
        throw new Error("Provide a valid context");
    }

    const{setSignIn} = context;


    return (
        <div className={`w-full h-full p-16`}>
            <div className={`w-full h-full flex border border-gray-400 rounded-lg`}>
                <div className={`w-1/2 h-full bg-[url('/images/signUpImage.png')] bg-contain bg-no-repeat rounded-l-md rounded-bl-md`} style={{backgroundSize:'100% 100%'}}></div>
                <div className={`w-1/2 h-full px-24 pt-10 pb-2`}>
                    <h1 className={`w-full h-[10%] text-4xl font-semibold text-gray-900`}>FASCO</h1>

                    <div className={`w-full h-[85%]`}>
                        <div className={`w-full h-[32%] pt-6 space-y-3 flex flex-col items-center`}>
                            <h1 className={`w-full text-xl text-left font-semibold text-gray-900`}>Sign In To FASCO</h1>
                            <div className={`w-full h-[50px] flex justify-between space-x-8 mb-12`}>
                                <button className={`border p-1 rounded-md border-blue-500 px-6 flex items-center justify-center space-x-1.5`} style={{boxShadow:'0px 0px 5px rgba(0,0,100,0.5)'}}>
                                    <img src="/icons/google.png" alt="google" width={30} height={30} />
                                    <p>Sign Up With Google</p>
                                </button>
                                <button className={`border p-1 rounded-md border-blue-500 px-6 flex items-center justify-center space-x-1.5`} style={{boxShadow:'0px 0px 5px rgba(0,0,100,0.5)'}}>
                                    <img src="/icons/gmail.png" alt="google" width={30} height={30} />
                                    <p>Sign Up With Gmail</p>
                                </button>
                            </div>
                            <div className={`w-full h-[5%] text-lg text-gray-600 font-bold flex items-center justify-center mb-8 space-x-1.5`}>
                                <div className={`w-8 h-1 rounded-md bg-gray-600`}></div>
                                <p>OR</p>
                                <div className={`w-8 h-1 rounded-md bg-gray-600`}></div>
                            </div>
                            <form action="" className={`w-full grid grid-cols-2 grid-rows-3 gap-4`}>
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    className={`col-span-1 h-[40px] border-b-2 border-gray-400 focus:outline-0`}
                                />
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    className={`col-span-1 h-[40px] border-b-2 border-gray-400 focus:outline-0`}
                                />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className={`col-span-1 h-[40px] border-b-2 border-gray-400 focus:outline-0`}
                                    required={true}
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    className={`col-span-1 h-[40px] border-b-2 border-gray-400 focus:outline-0`}
                                    required={true}
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className={`col-span-1 h-[40px] border-b-2 border-gray-400 focus:outline-0`}
                                    required={true}
                                />
                                <input
                                    type="password"
                                    placeholder="Confirm password"
                                    className={`col-span-1 h-[40px] border-b-2 border-gray-400 focus:outline-0`}
                                    required={true}
                                />
                            </form>
                            <button className={`w-[90%] p-2 text-white bg-black rounded-md`}>
                                Create Account
                            </button>
                            <p>
                                Already have an account?
                                <Link href={'/SignIn'} className={`text-blue-500 ml-1`} onClick={()=>{
                                    Router.push("/SignIn")
                                    setSignIn(true);
                            }}>Sign In</Link>
                            </p>
                        </div>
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