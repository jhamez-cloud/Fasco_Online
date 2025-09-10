"use client"

import React, {useContext,useState} from 'react';
import NavBar from "@/app/components/NavBar";
import SubscribePanel from "@/app/components/SubscribePanel";
import Footer from "@/app/components/Footer";
import {StateContext} from "@/Context/StateContext";

const Page = () => {

    const context = useContext(StateContext);
    if(!context){
        throw new Error('Page not found');
    }

    const{orderItem,orderPayment} = context;

    const [shippingFee,setShippingFee] = useState<number>(40);
    const [totalAmount,setTotalAmount] = useState<number>(shippingFee + orderPayment);
    const [method, setMethod] = useState("credit-card");

    return (
        <div className={`w-full min-h-screen`}>
            <NavBar/>
            <section className={`w-full px-36 pb-8 border-b-2 border-b-gray-400 mt-32`}>
                <div className={`w-full flex flex-col items-center`}>
                    <h1 className={`text-4xl font-semibold`}>FASCO Demo Checkout</h1>
                </div>
            </section>
            <section className={`w-full min-h-[1000px] mb-12 flex pl-36 border-b-2 border-b-gray-400`}>
                <div className={`w-1/2 h-full pr-4`}>
                    <div className={`w-full h-[120px] mb-8 space-y-4`}>
                        <div className={`w-full h-[50px] flex justify-between items-end`}>
                            <p className={`text-4xl font-bold text-gray-600`}>Contact</p>
                            <p className={`text-sm`}>Don't Have an account?<span className={`text-blue-500`}>Create One</span></p>
                        </div>
                        <input type="text" placeholder={`Email Address`} className={`w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400`} />
                    </div>
                    <div className={`w-full h-[350px] space-y-1.5`}>
                        <p className={`w-full text-4xl font-bold text-gray-600`}>Delivery</p>
                        <form action="" className={`w-full h-11/12 space-y-2`}>
                            <input type="text" placeholder={`Country/Region`} className={`w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400`} />
                            <div className={`w-full h-[50px] space-x-2 flex `}>
                                <input type="text" placeholder={`Firstname`} className={`w-1/2 h-full p-2 rounded-md focus:outline-0 border-2 border-gray-400`} />
                                <input type="text" placeholder={`Lastname`} className={`w-1/2 h-full p-2 rounded-md focus:outline-0 border-2 border-gray-400`} />
                            </div>
                            <input type="text" placeholder={`Address`} className={`w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400`} />
                            <div className={`w-full h-[50px] space-x-2 flex `}>
                                <input type="text" placeholder={`City`} className={`w-1/2 h-full p-2 rounded-md focus:outline-0 border-2 border-gray-400`} />
                                <input type="text" placeholder={`Postal Code`} className={`w-1/2 h-full p-2 rounded-md focus:outline-0 border-2 border-gray-400`} />
                            </div>
                            <div className={`w-full h-[50px] flex justify-start space-x-1.5 pl-1 pt-2`}>
                                <input type="checkbox" className={`w-[20px] h-[20px] ring-1`}/>
                                <p>Save These Info For Future.</p>
                            </div>
                        </form>
                    </div>
                    <div className={`w-full h-[350px] space-y-1.5`}>
                        <p className="w-full text-4xl font-bold text-gray-600">Payment</p>
                        <form action="" className="w-full h-11/12 space-y-2">
                            {/* Payment Method Selector */}
                            <select
                                value={method}
                                onChange={(e) => setMethod(e.target.value)}
                                className="w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                            >
                                <option value="credit-card">Credit Card</option>
                                <option value="paypal">PayPal</option>
                                <option value="momo-mtn">Mobile Money - MTN</option>
                                <option value="momo-telecel">Mobile Money - Telecel</option>
                                <option value="momo-airteltigo">Mobile Money - AirtelTigo</option>
                            </select>

                            {/* Credit Card Fields */}
                            {method === "credit-card" && (
                                <div className="w-full h-[120px] space-y-2 flex flex-col px-2">
                                    <input
                                        type="text"
                                        placeholder="Card Number"
                                        className="w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                                    />
                                    <div className="w-full h-[50px] space-x-2 flex">
                                        <input
                                            type="text"
                                            placeholder="Expiration Date"
                                            className="w-1/2 h-full p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Security Code"
                                            className="w-1/2 h-full p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Card Holder Name"
                                        className="w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                                    />
                                </div>
                            )}

                            {/* PayPal Fields */}
                            {method === "paypal" && (
                                <div className="w-full h-[70px] space-y-2 flex flex-col px-2">
                                    <input
                                        type="email"
                                        placeholder="PayPal Email"
                                        className="w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                                    />
                                </div>
                            )}

                            {/* Mobile Money Fields */}
                            {(method === "momo-mtn" ||
                                method === "momo-telecel" ||
                                method === "momo-airteltigo") && (
                                <div className="w-full h-[100px] space-y-2 flex flex-col px-2">
                                    <input
                                        type="text"
                                        placeholder="Mobile Number"
                                        className="w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Account Name"
                                        className="w-full h-[50px] p-2 rounded-md focus:outline-0 border-2 border-gray-400"
                                    />
                                </div>
                            )}

                            {/* Save Info Checkbox */}
                            <div className="w-full h-[50px] flex justify-start space-x-1.5 pl-3 pt-8">
                                <input
                                    type="checkbox"
                                    className="w-[20px] h-[20px] ring-1"
                                />
                                <p>Save These Info For Future.</p>
                            </div>
                        </form>
                    </div>
                    <button className={`w-full h-[50px] p-2 rounded-md bg-black text-white mb-4`}>
                        Pay Now
                    </button>
                    <p className={`text-lg text-gray-400 text-center`}>Copyright &copy;2025 FASCO. All Rights Reserved.</p>
                </div>
                <div className={`w-1/2 h-full`}>
                    <div className={`w-full min-h-[600px] bg-gray-100 mb-12 pr-36`}>
                        {
                            orderItem.map((item,index)=>(
                                <figure key={item.id} className={`w-full h-[200px] flex p-2 space-x-2.5 relative`}>
                                    <img src={item.image} alt="" className={`w-1/3 h-full`}/>
                                    <span className={`w-[20px] h-[20px] rounded-full bg-red-500 text-white text-sm absolute top-1 right-[64%] flex justify-center items-center`}>
                                        {item.quantity}
                                    </span>
                                    <figcaption className={`w-2/3 h-[200px] flex flex-col items-start justify-center`}>
                                        <p className={`text-lg font-medium`}>{item.name}</p>
                                        <div className={`w-full h-2/3 flex justify-between text-gray-600`}>
                                            <p>{item.color}</p>
                                            <p>${item.price}.00</p>
                                        </div>
                                    </figcaption>
                                </figure>
                            ))
                        }
                        <div className={`w-full h-[60px] flex space-x-1.5 p-2 pr-0`}>
                            <input type="text" placeholder={`Discount Code`} className={`w-2/3 h-full p-1 focus:outline-0 rounded-lg bg-white text-black`} style={{boxShadow:"0 0 5px rgba(0,0,0,0.5)"}}/>
                            <button className={`w-1/3 h-full rounded-lg bg-black text-white`} style={{boxShadow:"0 0 5px rgba(0,0,0,0.5)"}}>Apply</button>
                        </div>
                        <div className={`w-full p-4 pt-0 pr-0 text-lg text-gray-600`}>
                            <p className={`w-full flex justify-between`}>
                                <span>Subtotal</span>
                                <span>${orderPayment}.00</span>
                            </p>
                            <p className={`w-full flex justify-between`}>
                                <span>Shipping Fee</span>
                                <span>${shippingFee.toString()}.00</span>
                            </p>
                            <p className={`w-full flex justify-between font-semibold text-gray-800`}>
                                <span>Total</span>
                                <span>${totalAmount.toString()}.00</span>
                            </p>
                        </div>
                    </div>
                    <div className={`w-full h-[400px] border-l-2 border-l-gray-400`}></div>
                </div>
            </section>
            <SubscribePanel/>
            <Footer/>
        </div>
    );
};

export default Page;