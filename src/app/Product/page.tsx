"use client"

import React, {useContext,useState,useRef} from 'react';
import {StateContext} from "@/Context/StateContext";
import NavBar from "@/app/components/NavBar";
import TruncatedBanner from "@/app/components/ui/TruncatedBanner";
import Banner from "@/app/components/ui/Banner";
import LimitedItems from "@/app/components/LimitedItems";
import CountDown from "@/app/components/ui/CountDown";
import SubscribePanel from "@/app/components/SubscribePanel";
import Footer from "@/app/components/Footer";
import CheckItemVariants from "@/app/components/ui/checkItemVariants";
import Stars from "@/app/components/ui/stars";
import LimitedItemCountDown from "@/app/components/ui/LimitedItemCountDown";
import Link from "next/link";
import {OrderDetails} from "@/Context/Types";

const Page = () => {

    const context = useContext(StateContext);
    if(!context){
        throw new Error('Page not found');
    }

    const {checkItem,setCheckItem,setOrderItem,wrapped,setWrapped} = context;

    const [selectedColor,setSelectedColor] = useState<string>('');
    const [orderQuantity,setOrderQuantity] = useState<number>(1);
    const [selectSize,setSelectSize] = useState<string>('');
    const [miniCartIsOpen,setMiniCartIsOpen] = useState<boolean>(false);
    const [subtotal,setSubtotal] = useState<number>(checkItem.price);
    const [isChecked,setIsChecked] = useState<boolean>(false);

    const HandleSelectedColor = (e) => {
        setSelectedColor(e.currentTarget.dataset.color);
    }

    const AddToCart = (newOrder: OrderDetails) => {
        setCheckItem(prev=>({...prev,quantity:prev.quantity + 1}));

        setOrderItem(prevState => {
            // find if item already exists (check by id + color + size usually)
            const existingIndex = prevState.findIndex(
                item =>
                    item.id === newOrder.id &&
                    item.color === newOrder.color &&
                    item.size === newOrder.size
            );

            if (existingIndex !== -1) {
                // update quantity if duplicate
                const updated = [...prevState];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    quantity: updated[existingIndex].quantity + newOrder.quantity,
                };
                return updated;
            }

            // if no duplicate, add new item
            return [...prevState, newOrder];
        });
    };

    const Order = {
        id:Date.now().toString(),
        name:checkItem.name,
        price:checkItem.price,
        image:checkItem.image,
        color:selectedColor,
        quantity:orderQuantity,
        size:selectSize,
    }

    const ToggleMiniCart = () => {
        setMiniCartIsOpen(!miniCartIsOpen);
        //alert("Mini cart is open");
    }

    const WrapItem = (e) => {
        setWrapped(!e.target.checked);

    }

    return (
        <div className={`w-full min-h-screen`}>
            <NavBar openMiniCart={ToggleMiniCart}/>
            <section className={`w-full h-[900px] p-4 pt-12 mb-16 mt-16 px-36 space-x-12 relative flex`}>
                <div className={`w-[50%] h-[75%] flex`}>
                    <div className={`h-full w-1/6 grid-cols-[repeat(1,90%] grid-rows-[repeat(7,15%)] space-y-1.5`}>
                        <CheckItemVariants image={`/images/itemcheck1.png`}/>
                        <CheckItemVariants image={`/images/itemcheck2.png`}/>
                        <CheckItemVariants image={`/images/itemcheck3.png`}/>
                        <CheckItemVariants image={`/images/itemcheck4.png`}/>
                        <CheckItemVariants image={`/images/itemcheck5.png`}/>
                        <CheckItemVariants image={`/images/itemcheck6.png`}/>
                        <CheckItemVariants image={`/images/itemcheck4.png`}/>
                    </div>
                    <div className={`w-5/6`}>
                        <img src={checkItem.image} alt="" className={`shadow-md w-full h-[80%]`}/>
                    </div>
                </div>

                <div className={`w-[50%] h-full`}>
                    <p className={`font-medium text-sm text-gray-400`}>FASCO</p>
                    <div className={`w-full flex justify-between`}>
                        <p className={`w-[80%] text-2xl font-medium`}>{checkItem.name}</p>
                        <img src="/icons/rate.png" alt="item quality" className={`w-[30px] `}/>
                    </div>
                    <Stars rating={4}/>
                    <p className={`text-2xl font-bold py-4`}>${checkItem.price}.00&nbsp;
                        <span className={`text-gray-400 text-lg font-medium line-through mr-4`}>{`${checkItem.prevPrice?`$ ${checkItem.prevPrice}.00`:''}`}</span>
                        {checkItem.prevPrice?<span className={`bg-red-500 text-white text-lg p-0.5 px-1 rounded-3xl`}>{`Save ${Math.floor(100 - (checkItem.price * 100)/checkItem.prevPrice)}%`}</span>:''}
                    </p>
                    <p className={`w-full h-[30px] flex items-center space-x-1.5 text-gray-400 pb-4`}>
                        <img src="/icons/views.png" alt="views"/>
                        <span>24 People are viewing this item</span>
                    </p>
                    <div className={`w-full h-[50px] mb-4 bg-red-200 text-red-400 border border-red-500 rounded-md flex justify-between items-center px-2`}>
                        <p className={`text-lg font-medium`}>Hurry Up! Sale Ends in :</p>
                        <LimitedItemCountDown daysLeft={3}/>
                    </div>
                    <div className={`mb-4`}>
                        <p className={`text-gray-600 font-semibold text-lg`}>Only <span className={`font-bold text-lg text-black`}>9</span> item(s) left in stock!</p>
                        <hr/>
                    </div>
                    <div className={`space-y-1.5 mb-4`}>
                        <p className={`text-lg font-semibold`}>Size: {selectSize}</p>
                        <div className={`w-full flex space-x-2`}>
                            <button className={`text-lg cursor-pointer w-[40px] h-[40px] border-2 rounded-sm ${selectSize == 'S'?'text-white bg-black font-semibold':'text-gray-600 border-gray-400 font-light'} `} onClick={()=>{setSelectSize(`S`)}}>S</button>
                            <button className={`text-lg  cursor-pointer w-[40px] h-[40px] border-2 rounded-md ${selectSize == 'M'?'text-white bg-black font-semibold':'text-gray-600 border-gray-400 font-light'} `} onClick={()=>{setSelectSize(`M`)}}>M</button>
                            <button className={`text-lg  cursor-pointer w-[40px] h-[40px] border-2 rounded-sm ${selectSize == 'L'?'text-white bg-black font-semibold':'text-gray-600 border-gray-400 font-light'}`} onClick={()=>{setSelectSize(`L`)}}>L</button>
                            <button className={`text-lg  cursor-pointer w-[40px] h-[40px] border-2 rounded-sm ${selectSize == 'XL'?'text-white bg-black font-semibold':'text-gray-600 border-gray-400 font-light'}`} onClick={()=>{setSelectSize(`XL`)}}>XL</button>
                        </div>
                    </div>
                    <div className={`mb-4`}>
                        <p className={`text-lg font-semibold`}>Color:&nbsp;{selectedColor}</p>
                        <p className={`w-full flex space-x-1.5`}>
                            <button
                                onClick={HandleSelectedColor}
                                data-color={checkItem.colors[1]}
                                className={`rounded-full cursor-pointer transition-all duration-200
                                ${selectedColor === checkItem.colors[1]
                                    ? "p-1 border-1 border-black"   // selected state
                                    : "p-0 border-0"} 
                                    w-[24px] h-[24px] flex items-center justify-center`}
                            >
                                  <span
                                      className={`
                                      rounded-full transition-all duration-200
                                      ${selectedColor === checkItem.colors[1]
                                          ? "w-[14px] h-[14px]"   // shrink when selected
                                          : "w-[20px] h-[20px]"} 
                                    `}
                                      style={{ backgroundColor: checkItem.colors[1]?.toString() }}
                                  >
                                  </span>
                            </button>
                            <button
                                onClick={HandleSelectedColor}
                                data-color={checkItem.colors[0]}
                                className={`rounded-full cursor-pointer transition-all duration-200
                                ${selectedColor === checkItem.colors[0]
                                    ? "p-1 border-1 border-black"   // selected state
                                    : "p-0 border-0"} 
                                    w-[24px] h-[24px] flex items-center justify-center`}
                            >
                                  <span
                                      className={`
                                      rounded-full transition-all duration-200
                                      ${selectedColor === checkItem.colors[0]
                                          ? "w-[14px] h-[14px]"   // shrink when selected
                                          : "w-[20px] h-[20px]"} 
                                    `}
                                      style={{ backgroundColor: checkItem.colors[0]?.toString() }}
                                  >
                                  </span>
                            </button>
                        </p>
                    </div>
                    <div className={`mb-16 space-y-1.5`}>
                        <p className={`text-lg font-medium`}>Quantity</p>
                        <div className={`w-full h-[40px] flex space-x-8`}>
                            <div className={`w-[20%] border border-gray-200 rounded-sm flex`}>
                                <button className={`w-1/3 h-full border-r-1 cursor-pointer border-r-gray-400 text-lg flex justify-center items-center font-semibold`} onClick={()=> setOrderQuantity(prev=> prev > 0?prev - 1:0)}>–</button>
                                <button className={`w-1/3 h-full border-r-1 border-r-gray-400 text-lg flex justify-center items-center font-semibold`}>{orderQuantity.toString()}</button>
                                <button className={`w-1/3 h-full text-lg cursor-pointer flex justify-center items-center font-semibold`} onClick={()=>setOrderQuantity(prev=> prev + 1)}>+</button>
                            </div>
                            <button onClick={()=>AddToCart(Order)} className={`w-[80%] border border-black font-semibold rounded-sm cursor-pointer`}>ADD TO CART</button>
                        </div>
                    </div>
                    <div className={`w-full h-[50px] space-x-4 text-lg font-medium flex py-2 border-b-1 border-gray-200`}>
                        <div className={`h-full space-x-1.5 flex justify-center`}>
                            <img src="/icons/compareIcon.png" alt="compare" className={`w-[15px] h-[25px]`}/>
                            <p>Compare</p>
                        </div>
                        <div className={`h-full space-x-1.5 flex justify-center`}>
                            <img src="/icons/askQuestion.png" alt="FAQ" className={`w-[20px] h-[25px]`}/>
                            <p>Ask a question</p>
                        </div>
                        <div className={`h-full space-x-1.5 flex justify-center`}>
                            <img src="/icons/share.png" alt="sharing" className={`w-[15px] h-[25px]`}/>
                            <p>Share</p>
                        </div>
                    </div>
                    <div className={`w-full h-[60px] text-lg font-medium flex flex-col pt-8 mb-13`}>
                        <div className={`space-x-2 flex`}>
                            <img src="/icons/delivery.png" alt="delivery" className={`w-[25px] h-[25px]`}/>
                            <p>Estimated Delivery: <span className={`font-normal text-gray-400`}>July 30 - Aug 03</span></p>
                        </div>
                        <div className={`space-x-2 flex`}>
                            <img src="/icons/ship.png" alt="shipping" className={`w-[25px] h-[25px]`}/>
                            <p>Free Shipping and Returns: <span className={`font-normal text-gray-400`}>On All Orders Above $100.00</span></p>
                        </div>
                    </div>
                    <div className={`w-full h-[100px] flex flex-col items-center justify-evenly bg-gray-100`}>
                        <img src="/icons/paymentMethod.png" alt="payment"/>
                        <p className={`text-lg font-medium`}>Guarantee Safe and Secure Checkout</p>
                    </div>
                </div>

                <div className={`${miniCartIsOpen?'absolute -inset-16 inset-x-0  z-50 bottom-60' +
                    ' shadow-md' +
                    ' flex':'hidden'}`}>
                    <div className={`w-[60%] h-full bg-black opacity-50`}>

                    </div>
                    <div className={`w-[40%] h-full  bg-white z-50 opacity-100 p-8 px-8 pt-2`}>
                        <div className={`w-full h-[40px] flex justify-between items-center mb-2`}>
                            <h1 className={`text-3xl font-bold`}>Shopping Cart</h1>
                            <div onClick={()=>setMiniCartIsOpen(false)} className={`w-[30px] h-full relative cursor-pointer`}>
                                <div className={`w-[20px] h-[3px] absolute top-1/2 left-0 bg-black rounded-sm rotate-45`}></div>
                                <div className={`w-[20px] h-[3px] absolute top-1/2 left-0 bg-black rounded-sm -rotate-45`}></div>
                            </div>
                        </div>
                        <p className={`text-lg text-gray-400 mb-8 `}>Buy <span className={`text-black font-semibold`}>$125.00</span> More and Get <span className={`text-black font-semibold`}>Free Shipping</span>.</p>

                        <figure className={`w-full h-1/3 border-b-2 mb-36 pb-4 border-b-gray-300 flex space-x-4`}>
                            <img src={checkItem.image} alt={checkItem.name} className={`w-1/3 h-full`}/>
                            <figcaption className={`w-2/3 h-full space-y-1`}>
                                <p className={`text-lg font-medium`}>{checkItem.name}</p>
                                <p className={`text-gray-400 `}>Color:&nbsp;{selectedColor}</p>
                                <p>${checkItem.price?.toString()}.00</p>
                                <div className={`w-[40%] bg-gray-200 border border-gray-200 rounded-sm flex`}>
                                    <button className={`w-1/3 h-full border-r-1 cursor-pointer border-r-gray-400 text-lg flex justify-center items-center font-semibold`} /*onClick={()=>setCheckItem(prev=>({...prev,quantity:prev.quantity>1?prev.quantity - 1:prev.quantity}))}*/>–</button>
                                    <button className={`w-1/3 h-full border-r-1 border-r-gray-400 text-lg text-gray-500 flex justify-center items-center font-semibold`}>{orderQuantity.toString()}</button>
                                    <button className={`w-1/3 h-full text-lg cursor-pointer flex justify-center items-center font-semibold`} /*onClick = {()=>{setCheckItem(prev=>({...prev,quantity:prev.quantity + 1}))}}*/ >+</button>
                                </div>
                                <p className={`w-full font-light text-red-500`}>You can not increase or decrease product quantity while in cart. Go Back to Product Page to add or remove item</p>
                            </figcaption>
                        </figure>
                        <div className={`w-full h-[50px] mb-4 flex items-center space-x-2 border-b-2 border-b-gray-300`}>
                            <input type="checkbox" className={`w-[20px] h-[20px] ring-1`} checked={wrapped} onChange={(e)=>setWrapped(e.target.checked)}/>
                            <p className={`text-lg font-medium text-gray-400`}>For <span className={`text-black font-semibold`}>$10.00</span> Please Wrap The Product.</p>
                        </div>
                        <div className={`w-full h-[100px] space-y-2`}>
                            <div className={`w-full h-[40px] flex justify-between`}>
                                <p className={`text-lg font-semibold`}>Subtotal</p>
                                <p className={`text-lg font-semibold`}>${`${isChecked?(subtotal+10).toString():subtotal.toString()}`}.00</p>
                            </div>
                            <button className={`w-full h-[40px] bg-black text-white p-2 rounded-md`}>Checkout</button>
                        </div>
                        <p className={`w-full flex justify-center underline font-medium text-lg cursor-pointer`}><Link href={`/Cart`}>View Cart</Link></p>
                    </div>
                </div>
            </section>
            <TruncatedBanner/>
            <Banner/>
            <LimitedItems timer={<CountDown/>}/>
            <SubscribePanel/>
            <Footer/>
        </div>
    );
};

export default Page;