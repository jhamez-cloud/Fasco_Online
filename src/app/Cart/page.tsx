"use client"

import React, {useContext, useState} from 'react';
import NavBar from "@/app/components/NavBar";
import SubscribePanel from "@/app/components/SubscribePanel";
import Footer from "@/app/components/Footer";
import {StateContext} from "@/Context/StateContext";
import {OrderDetails} from "@/Context/Types";
import Link from "next/link";

const Page = () => {

    const context = useContext(StateContext);
    if(!context){
        throw new Error('Page not found');
    }

    const {checkItem,setOrderItem,orderItem,wrapped,setWrapped,setOrderPayment} = context;

    const [orderQuantity,setOrderQuantity] = useState<number>(1);
    const [isChecked,setIsChecked] = useState<boolean>(false);

    const subtotal = orderItem.reduce(
        (acc, item) => acc + (item.price ?? 0) * item.quantity,
        0
    );

    const HandleCheckout = ()=>{
        wrapped?setOrderPayment(subtotal + 10):setOrderQuantity(subtotal);
    }


    return (
        <div className={`w-full min-h-screen`}>
            <NavBar/>
            <section className={`w-full px-36 mt-32`}>
                <div className={`w-full flex flex-col items-center`}>
                    <h1 className={`text-4xl font-semibold`}>Shopping Cart</h1>
                    <p className={`font-medium`}>Products&nbsp;&nbsp;{`>`}&nbsp;&nbsp;Cart</p>
                </div>
                <div></div>
            </section>
            <section className={`w-full px-36 mt-8`}>
                <div className={`w-full h-[40px] flex border-b-2 border-b-gray-300 space-x-4`}>
                    <h1 className={`w-[30%] h-full text-lg font-medium text-left`}>Product</h1>
                    <h1 className={`w-[30%] h-full text-lg font-medium text-left`}>Price</h1>
                    <h1 className={`w-[30%] h-full text-lg font-medium text-left`}>Quantity</h1>
                    <h1 className={`w-[10%] h-full text-lg font-medium text-right`}>Total</h1>
                </div>
                {orderItem.map((item ,index)=> (
                    <div
                        key={index}
                        className="w-full h-[300px] py-4 flex border-b-2 border-b-gray-300 space-x-4"
                    >
                        {/* Image + details */}
                        <figure className="w-[30%] h-full text-lg font-medium text-left flex space-x-2">
                            <img
                                src={item.image}
                                alt={item.name ?? "Item"}
                                className="w-1/2 h-full"
                            />
                            <figcaption className="w-1/2 h-full space-y-4">
                                <h1 className="text-lg font-medium">{item.name}</h1>
                                <p className="text-gray-400">Color: {item.color}</p>
                                <p
                                    className="text-sm text-gray-400 underline cursor-pointer"
                                    onClick={() =>
                                        setOrderItem((prev: OrderDetails[]) =>
                                            prev.filter(i => i.id !== item.id)
                                        )
                                    }
                                >
                                    Remove
                                </p>
                            </figcaption>
                        </figure>

                        {/* Price */}
                        <p className="w-[30%] h-full text-lg font-medium text-left">
                            ${item.price?.toString()}.00
                        </p>

                        {/* Quantity controls */}
                        <div className="w-[30%] h-full text-lg font-medium text-left">
                            <div className="w-[40%] border border-gray-200 rounded-sm flex">
                                <button
                                    className="w-1/3 h-full border-r border-r-gray-400 cursor-pointer text-lg flex justify-center items-center font-semibold"
                                    onClick={() =>
                                        setOrderItem((prev: OrderDetails[]) =>
                                            prev.map(i =>
                                                i.id === item.id
                                                    ? { ...i, quantity: Math.max(i.quantity - 1, 1) }
                                                    : i
                                            )
                                        )
                                    }
                                >
                                    –
                                </button>
                                <button className="w-1/3 h-full border-r border-r-gray-400 text-lg text-gray-500 flex justify-center items-center font-semibold">
                                    {item.quantity.toString()}
                                </button>
                                <button
                                    className="w-1/3 h-full text-lg cursor-pointer flex justify-center items-center font-semibold"
                                    onClick={() =>
                                        setOrderItem((prev: OrderDetails[]) =>
                                            prev.map(i =>
                                                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                                            )
                                        )
                                    }
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Total */}
                        <p className="w-[10%] h-full text-lg font-medium text-right">
                            ${(item.price ?? 0) * item.quantity}.00
                        </p>
                    </div>
                ))}

            </section>
            <section className={`mb-20 w-full h-[200px] px-36 py-4 flex justify-end`}>
                <div className={`w-1/3 h-full space-y-2`}>
                    <div className={`w-full h-[50px] mb-4 flex items-center space-x-2 border-b-2 border-b-gray-300`}>
                        <input type="checkbox" className={`w-[20px] h-[20px] ring-1`} checked={wrapped} onChange={(e)=>{setWrapped(e.target.checked)}}/>
                        <p className={`text-lg font-medium text-gray-400`}>For <span className={`text-black font-semibold`}>$10.00</span> Please Wrap The Product.</p>
                    </div>
                    <div className={`w-full h-[40px] flex justify-between`}>
                        <p className={`text-lg font-semibold`}>Subtotal</p>
                        <p className="text-lg font-semibold">
                            ${wrapped ? subtotal + 10 : subtotal}.00
                        </p>
                    </div>
                    <button onClick={HandleCheckout} className={`w-full h-[40px] bg-black text-white p-2 rounded-md`}><Link href={`/CheckOut`}>Checkout</Link></button>
                </div>
            </section>
            <SubscribePanel/>
            <Footer/>
        </div>
    );
};

export default Page;