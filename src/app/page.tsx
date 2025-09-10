"use client"

import Button from "@/app/components/ui/Button";
import HeaderHero from "@/app/components/HeaderHero";
import FashionCard from "@/app/components/FashionCard";
import TruncatedBanner from "@/app/components/ui/TruncatedBanner";
import Banner from "@/app/components/ui/Banner";
import InstagramGallery from "@/app/components/InstagramGallery";
import SubscribePanel from "@/app/components/SubscribePanel";
import Footer from "@/app/components/Footer";
import OverlapSwiper from "@/app/components/Slider";
import CountDown from "@/app/components/ui/CountDown";
import LimitedItems from "@/app/components/LimitedItems";
import CustomerSwiper from "@/app/components/Slider";
import HomeNavBar from "@/app/components/HomeNavBar";


export default function Home() {

    return (
      <div className={`w-full min-h-screen`}>
          <section className={`w-full h-auto pt-4 pl-32 `}>
              <header className={`w-full h-auto mb-24`}>
                  <HomeNavBar/>
                  <section className={`flex mt-32`}>
                      <HeaderHero/>
                      <div className={`w-[200px] flex items-end justify-around`}>
                          <button className={`text-2xl  bg-black rounded-md w-[40px] h-[40px]`}>
                              <img src="/icons/cart.png" alt="" className={`rounded-md`}/>
                          </button>
                          <button className={`text-2xl text-black bg-white border-1 border-black w-[40px] h-[40px] rounded-full`}>↑</button>
                      </div>
                  </section>
              </header>
              <div className={`w-full h-[100px] pr-48`}>
                  <ul className={`flex items-center justify-between`}>
                      <li><img src="/logo/chanel.png" alt=""/></li>
                      <li><img src="/logo/louisvuitton.png" alt=""/></li>
                      <li><img src="/logo/prada.png" alt=""/></li>
                      <li><img src="/logo/calvinKlein.png" alt=""/></li>
                      <li><img src="/logo/denim.png" alt=""/></li>
                  </ul>
              </div>
          </section>
         <LimitedItems timer={<CountDown/>}/>
          <section className={`w-full h-auto px-32 flex flex-col items-center space-y-4 mb-20`}>
              <div className={`w-full text-center`}>
                  <h1 className={`text-4xl text-gray-600 font-medium`}>New Arrivals</h1>
              </div>
                <div className={`w-full`}>
                    <p  className={`text-lg font-light text-gray-600 text-center px-48`}>
                        lorem ipsum dolor sit amet, consectetur adipisislorem ipsum dolor sit amet, consectetur
                        adipisislorem ipsum dolor sit amet, consectetur adipisislorem ipsum dolor sit amet, consectetur adipisis
                    </p>
                </div>
                <ul className={`w-full h-[50px] flex justify-around items-center text-lg `}>
                    <li className={`hover:text-white hover:bg-black hover:p-2 hover:rounded-md active:text-red-500`}>Men's Fashion</li>
                    <li className={`hover:text-white hover:bg-black hover:p-2 hover:rounded-md`}>Women's Fashion</li>
                    <li className={`hover:text-white hover:bg-black hover:p-2 hover:rounded-md`}>Men Accessories</li>
                    <li className={`hover:text-white hover:bg-black hover:p-2 hover:rounded-md`}>Women Accessories</li>
                    <li className={`hover:text-white hover:bg-black hover:p-2 hover:rounded-md`}>Discount Deals</li>
                </ul>
                <ul className={`grid grid-cols-[repeat(3,33%)] grid-rows-[repeat(2,49%)] w-full min-h-2/3 gap-4`}>
                    <FashionCard image={`/images/wfashion1.png`} name={`Shiny Dress`} fashionDesigner={`Al Karam`} price={95.50} customerReview={`4.1k`} availability={21} stars={3}/>
                    <FashionCard image={`/images/wfashion2.png`} name={`Long Dress`} fashionDesigner={`Al Karam`} price={95.50} customerReview={`4.1k`} availability={15} stars={5}/>
                    <FashionCard image={`/images/wfashion3.png`} name={`Full Sweater`} fashionDesigner={`Al Karam`} price={95.50} customerReview={`4.1k`} availability={30} stars={4}/>
                    <FashionCard image={`/images/wfashion4.png`} name={`White Dress`} fashionDesigner={`Al Karam`} price={95.50} customerReview={`4.1k`} availability={50} stars={2}/>
                    <FashionCard image={`/images/wfashion5.png`} name={`Colorful Dress`} fashionDesigner={`Al Karam`} price={95.50} customerReview={`4.1k`} availability={20} stars={3}/>
                    <FashionCard image={`/images/wfashion6.png`} name={`White Dress`} fashionDesigner={`Al Karam`} price={95.50} customerReview={`4.1k`} availability={9} stars={5}/>
                </ul>
                <div className={`w-full flex justify-center items-center`}>
                    <Button children={`View More`} onClick={()=>{console.log('More')}} buttonSize={`lg`}/>
                </div>
          </section>
          <TruncatedBanner/>
          <Banner/>
          <InstagramGallery/>
          <section className="w-full mb-20 flex flex-col justify-center px-8 pb-3">
              <div className="w-full flex flex-col justify-center items-center space-y-4 mb-10">
                  <h1 className="text-3xl font-bold text-gray-900">
                      This Is What Our Customers Say
                  </h1>
                  <p className="font-light text-center max-w-2xl">
                      Lorem ipsum dolor sit amet, consectetur adipisicinvoluptate voluptatem voluptatum.
                  </p>
              </div>
              <CustomerSwiper/>
          </section>
          <SubscribePanel/>
          <Footer/>
      </div>
  );
}
