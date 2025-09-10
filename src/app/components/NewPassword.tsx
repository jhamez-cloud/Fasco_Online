import React from 'react';
import Link from "next/link";
import {useRouter} from "next/navigation";

const NewPassword = () => {

    const Router = useRouter();

    return (
        <div className={`w-full h-[63%] pt-16`}>
            <h1 className={`w-full text-left text-xl font-semibold pb-8`}>Enter New Password</h1>
            <form action="" className={`w-full space-y-4`}>
                <input
                    type="password"
                    placeholder="Password"
                    className={`w-full h-[50px] border-b-2 border-gray-400 focus:outline-0`}
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    className={`w-full h-[50px] border-b-2 border-gray-400 focus:outline-0 `}
                />
            </form>
            <div className={`w-full h-[60%] pt-4 px-8 space-y-3 flex justify-center`}>
                <button className={`w-[90%] h-[40px]  bg-blue-500 font-medium text-white rounded-md hover:cursor-pointer`} onClick={()=>{Router.push(`/`)}}>
                    Submit
                </button>
            </div>
        </div>
    );
};

export default NewPassword;