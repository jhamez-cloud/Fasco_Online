"use client"

import React from 'react';
import ShoppingCard from "@/app/components/ShoppingCard";
import TruncatedBanner from "@/app/components/ui/TruncatedBanner";
import Banner from "@/app/components/ui/Banner";
import InstagramGallery from "@/app/components/InstagramGallery";
import SubscribePanel from "@/app/components/SubscribePanel";
import Footer from "@/app/components/Footer";
import DropBox from "@/app/components/ui/DropBox";
import NavBar from "@/app/components/NavBar";


const Page = () => {
    return (
        <div className={`w-full min-h-screen`}>
            <NavBar/>
            <section className={`w-full px-36 mt-32`}>
                <div className={`w-full flex flex-col items-center`}>
                    <h1 className={`text-4xl font-semibold`}>Fashion</h1>
                    <p className={`font-medium`}>Home&nbsp;&nbsp;{`>`}&nbsp;&nbsp;Fashion</p>
                </div>
                <div></div>
            </section>
            <section className={`w-full px-36 pt-16 mb-20 flex`}>
                <div className={`w-[25%]`}>
                    <h1 className={`w-full text-xl font-medium mb-9`}>Filters</h1>

                    <div className={`w-full mb-8 space-y-2`}>
                        <h1 className={`font-medium text-lg`}>Size</h1>
                        <div className={`w-full pr-12 grid grid-cols-[repeat(3,20%)] grid-rows-[repeat(2,50%)] gap-2`}>
                            <button className={`text-lg font-light border-2 rounded-sm text-gray-600 border-gray-400`}>S</button>
                            <button className={`text-lg font-light border-2 rounded-sm text-gray-600 border-gray-400`}>M</button>
                            <button className={`text-lg font-light border-2 rounded-sm text-gray-600 border-gray-400`}>L</button>
                            <button className={`text-lg font-light border-2 rounded-sm text-gray-600 border-gray-400`}>XL</button>
                        </div>
                    </div>
                    <div className={`w-full mb-8 space-y-2`}>
                        <h1 className={`font-medium text-lg`}>Color</h1>
                        <div className={`w-full pr-12 grid grid-cols-[repeat(7,10%)] grid-rows-[repeat(2,35%)] gap-2`}>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-red-400`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-orange-400`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-yellow-400`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-green-300`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-blue-400`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-violet-500`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-purple-400`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-cyan-400`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-blue-900`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-sky-400`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-pink-800`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-teal-600`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-orange-600`}></button>
                            <button className={`p-1 w-[25px] h-[25px] rounded-full bg-red-600`}></button>
                        </div>
                    </div>
                    <div className={`w-full mb-8 space-y-2`}>
                        <h1 className={`font-medium text-lg`}>Price</h1>
                        <div>
                            <p className={`text-gray-600 font-normal w-full pr-[65%]`}>$0 - $50</p>
                            <p className={`text-gray-600 font-normal w-full pr-[55%]`}>$50 - $100</p>
                            <p className={`text-gray-600 font-normal w-full pr-[50%]`}>$100 - $150</p>
                            <p className={`text-gray-600 font-normal w-full pr-[40%]`}>$150 - $200</p>
                            <p className={`text-gray-600 font-normal`}>$300 - $400</p>
                        </div>
                    </div>
                    <div className={`w-full h-[80px] mb-8 space-y-2`}>
                        <DropBox menuName={`Brand`} children={
                            <div>
                                <div className={`w-full`}>
                                    Minimog&nbsp;&nbsp;Retrolie&nbsp;&nbsp;Brook
                                </div>
                                <div className={`w-full`}>
                                    Learts&nbsp;&nbsp;Vagabond&nbsp;Abby
                                </div>
                            </div>}
                        />
                    </div>
                    <div className={`w-full mb-8 space-y-2`}>
                        <DropBox menuName={`Collection`} children={
                            <ul>
                                <li>All Products</li>
                                <li>Best Selling</li>
                                <li>New Arrivals</li>
                                <li>Accessories</li>
                            </ul>
                        }/>
                    </div>
                    <div className={`w-full`}>
                        <h1 className={`font-medium text-lg`}>Tag</h1>
                        <div className={`w-full space-y-1 font-light`}>
                            <div className={`w-full`}>Fashion &nbsp;&nbsp; Hair &nbsp;&nbsp; Sandal &nbsp;&nbsp; Belt &nbsp;&nbsp; Bags &nbsp;&nbsp;</div>
                            <div className={`w-full`}>Snicker&nbsp;&nbsp;Denim&nbsp;&nbsp;Vagabond&nbsp;&nbsp;Minimog&nbsp;&nbsp;</div>
                            <div className={`w-full`}>Beachwear&nbsp;&nbsp;Sunglasses</div>
                        </div>
                    </div>
                </div>
                {/* Split Here */}
                <div className={`w-[72%] flex flex-col`}>
                    <div className={`w-full flex`}>
                        <select name="" id="" className={`font-medium text-lg mb-2`}>
                            <option value="">Best Selling</option>
                            <option value="">Popular</option>
                            <option value="">Exclusive</option>
                        </select>
                        <div>
                            <button></button>
                        </div>
                    </div>
                    <div className={`w-full grid grid-cols-[repeat(3,33%)] grid-rows-[repeat(3,33%)] gap-8`}>
                        <ShoppingCard image={`/images/shopImagea.png`} itemName={`Rounded Red Hat`} itemPrice={18} itemPrevPrice={25} itemColor1={`dodgerblue`} itemColor2={`black`}/>
                        <ShoppingCard image={`/images/shopImageb.png`} itemName={`Linen-blend Shirt`} itemPrice={25} itemColor1={`pink`} itemColor2={`yellow`}/>
                        <ShoppingCard image={`/images/shopImagec.png`} itemName={`Long-sleeve Coat`} itemPrice={20} itemColor1={`green`} itemColor2={`blue`}/>
                        <ShoppingCard image={`/images/shopImaged.png`} itemName={`Boxy Denim Hat`} itemPrice={50} itemPrevPrice={65} itemColor1={`dodgerblue`} itemColor2={`yellow`}/>
                        <ShoppingCard image={`/images/shopImagee.png`} itemName={`Linen PLain Top`} itemPrice={15} itemPrevPrice={20} itemColor1={`blue`} itemColor2={`black`}/>
                        <ShoppingCard image={`/images/shopImagef.png`} itemName={`Denim Jacket`} itemPrice={45} itemPrevPrice={55} itemColor1={`blue`} itemColor2={`black`}/>
                        <ShoppingCard image={`/images/shopImageg.png`} itemName={`Polarized Sunglasses`} itemPrice={20} itemColor1={`dodgerblue`} itemColor2={`orange`}/>
                        <ShoppingCard image={`/images/shopImageh.png`} itemName={`Rockstar Jacket`} itemPrice={35} itemPrevPrice={50} itemColor1={`dodgerblue`} itemColor2={`orangered`}/>
                        <ShoppingCard image={`/images/shopImagei.png`} itemName={`Dotted Black Dress`} itemPrice={20} itemColor1={`dodgerblue`} itemColor2={`white`}/>
                    </div>
                    <div className={`w-full h-[40px] flex justify-center items-center pt-16 mb-8`}>
                        <div className={`w-[20%] h-full flex justify-center shadow-md  space-x-1.5`}>
                            <button className={`w-[30px] h-[30px] rounded-full bg-gray-200 p-2 flex items-center justify-center`}>1</button>
                            <button className={`w-[30px] h-[30px] rounded-full  p-2 flex items-center justify-center`}>2</button>
                            <button className={`w-[30px] h-[30px] rounded-full  p-2 flex items-center justify-center`}>3</button>
                            <button className={`w-[30px] h-[30px] rounded-full  p-2 flex items-center justify-center`}>{'>'}</button>
                        </div>
                    </div>
                </div>
            </section>
            <TruncatedBanner/>
            <Banner/>
            <InstagramGallery/>
            <SubscribePanel/>
            <Footer/>
        </div>
    );
};

export default Page;