import React, {useContext} from 'react';
import NavLink from "@/app/components/ui/NavLink";
import Button from "@/app/components/ui/Button";
import {StateContext} from "@/Context/StateContext";
import signIn from "@/app/components/SignIn";

const HomeNavBar = () => {

    const context = useContext(StateContext);
    if(!context){
        throw new Error("Provide a valid context");
    }

    const{setSignIn,setForgotPassword,setSignUp} = context;


    return (
        <div className={`w-full h-[50px] flex justify-between items-center mb-24 py-4 z-50 shadow-md pr-[168px] fixed top-0 bg-white`}>
            <div className={`w-2/6`}>
                <p className={`text-4xl font-medium text-gray-600`}>
                    FASCO
                </p>
            </div>

            <div className={`w-1/2 flex justify-between items-center text-lg mr-4`}>
                <ul className={`w-full flex justify-evenly items-center space-x-4 font-light`}>
                    <li><NavLink href={`/`}>Home</NavLink></li>
                    <li><NavLink href={`/Shop`}>Shop</NavLink></li>
                    <li><NavLink href={`/Product`}>Products</NavLink></li>
                    <li><NavLink href={`/`}>Packages</NavLink></li>
                    <li onClick={()=>setSignIn(true)}><NavLink href={`/SignIn`}>Sign in</NavLink></li>
                </ul>

                <div className={`w-1/6`}>
                    <Button children={<NavLink href={`/SignUp`} children={`Sign Up`}/>} onClick={()=>{
                        setSignUp(true);
                    }} buttonSize={'sm'}/>
                </div>
            </div>
        </div>
    );
};

export default HomeNavBar;