"use client"

import React from 'react';
import {StateContext} from "@/Context/StateContext";
import {useState} from "react";
import {OrderDetails, ProductDetails} from "@/Context/Types";

const Provider = ({children}:{children:React.ReactNode}) => {
    const [signIn,setSignIn] = useState<boolean>(true);
    const [signUp,setSignUp] = useState<boolean>(false);
    const [forgotPassword,setForgotPassword] = useState<boolean>(false);
    const [confirmResetPassword,setConfirmResetPassword] = useState<boolean>(false);
    const [newPasswordPage,setNewPasswordPage] = useState<boolean>(false);
    const [checkItem,setCheckItem] = useState<ProductDetails>({
        id: null,
        name:"",
        image:'/images/no product found.webp',
        price:0,
        prevPrice: undefined,
        quantity:0,
        colors:[],
        color1:undefined,
        color2:undefined,
    });
    const [orderItem,setOrderItem] = useState<OrderDetails[]>([]);
    const [wrapped,setWrapped] = useState<boolean>(false);
    const [orderPayment,setOrderPayment] = useState<number>(0);

    return (
        <StateContext.Provider
            value={{
                signIn,setSignIn,
                signUp,setSignUp,
                forgotPassword,setForgotPassword,
                confirmResetPassword,setConfirmResetPassword,
                newPasswordPage,setNewPasswordPage,
                checkItem,setCheckItem,
                orderItem,setOrderItem,
                wrapped,setWrapped,
                orderPayment,setOrderPayment,
            }}
        >
            {children}
        </StateContext.Provider>
    );
};

export default Provider;