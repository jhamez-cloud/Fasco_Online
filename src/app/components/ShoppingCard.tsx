"use client"
import React from 'react';
import {useContext} from "react";
import {StateContext} from "@/Context/StateContext";
import {useRouter} from "next/navigation";

interface Props{
    image: string;
    itemName: string;
    itemPrice: number;
    itemPrevPrice?: number | undefined;
    itemColor1: string;
    itemColor2?: string;
}

const ShoppingCard = (props:Props) => {
    const context = useContext(StateContext);
    if(!context){
        throw new Error('Shopping Card Not Found');
    }
    const {setCheckItem} = context;
    const Router = useRouter();

    const HandleCheckItem = () => {
        setCheckItem(prev => ({...prev,
            name:props.itemName,
            image:props.image,
            price:props.itemPrice,
            prevPrice:props.itemPrevPrice,
            colors:[props.itemColor1,props.itemColor2]})
        );
        Router.push(`/Product`);
    }

    return (
        <figure
            className={`shopCard w-[300px] h-[450px] col-span-1 flex flex-col space-y-1.5 rounded-md hover:scale-110 hover:cursor-pointer transition-transform duration-500`}
            onClick={HandleCheckItem}
            style={{ boxShadow: "0 0 10px rgba(0,0,0,0.5)"}}
        >
            <img src={props.image} alt={props.itemName} className={`w-full h-[80%]`}/>
            <figcaption className={`w-full px-1`}>
                <p className={`font-medium`}>{props.itemName}</p>
                <p>${props.itemPrice}.00 &nbsp;&nbsp;<span className={`text-gray-400 font-medium line-through`}>{`${props.itemPrevPrice?`$ ${props.itemPrevPrice}.00`:''}`}</span></p>
                <div className={`space-x-1.5`}>
                    <button className={`p-1 rounded-full w-[15px] h-[15px]`} style={{backgroundColor:`${props.itemColor1}`}}></button>
                    <button className={`p-1 rounded-full w-[15px] h-[15px]`} style={{backgroundColor:`${props.itemColor2}`}}></button>
                </div>
            </figcaption>
        </figure>
    );
};

export default ShoppingCard;