import React from "react";
import {ProductDetails,OrderDetails} from "@/Context/Types";

export interface ContextType {
    signIn:boolean;
    setSignIn:React.Dispatch<React.SetStateAction<boolean>>;
    signUp:boolean;
    setSignUp:React.Dispatch<React.SetStateAction<boolean>>;
    forgotPassword:boolean;
    setForgotPassword:React.Dispatch<React.SetStateAction<boolean>>;
    confirmResetPassword:boolean;
    setConfirmResetPassword:React.Dispatch<React.SetStateAction<boolean>>;
    newPasswordPage:boolean;
    setNewPasswordPage:React.Dispatch<React.SetStateAction<boolean>>;
    checkItem:ProductDetails;
    setCheckItem:React.Dispatch<React.SetStateAction<ProductDetails>>;
    orderItem:OrderDetails[];
    setOrderItem:React.Dispatch<React.SetStateAction<OrderDetails[]>>;
    wrapped:boolean;
    setWrapped:React.Dispatch<React.SetStateAction<boolean>>;
    orderPayment:number;
    setOrderPayment:React.Dispatch<React.SetStateAction<number>>;
}