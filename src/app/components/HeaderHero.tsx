import React from 'react';
import Button from "@/app/components/ui/Button";
import {useRouter} from "next/navigation";

const HeaderHero = () => {

    const Router = useRouter();

    return (
        <div className={`w-full h-[600px] flex space-x-4`}>
            <div className={`w-[32%] h-full rounded-md bg-gray-200`}>
                <img src="/images/headerImage1.png" alt="image1" className={`h-full`}/>
            </div>

            <div className={`w-[32%] h-full grid grid-rows-4`}>
                <div className={`row-span-1 bg-gray-200 rounded-md`}>
                    <img src="/images/headerImage2.png" alt="" className={`w-full h-full`}/>
                </div>
                <div className={`row-span-2 flex flex-col justify-around items-center`}>
                    <p className={`text-7xl text-gray-900`}>ULTIMATE</p>
                    <p className={`text-8xl text-white [text-shadow:_-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]`}>SALE</p>
                    <p>NEW COLLECTION</p>
                    <Button children={`SHOP NOW`} onClick={()=>{Router.push(`/Shop`)}} buttonSize={`sm`}/>
                </div>
                <div className={`row-span-1 bg-gray-200 rounded-md`}>
                    <img src="/images/headerImage3.png" alt="" className={`w-full h-full`}/>
                </div>
            </div>

            <div className={`w-[32%] h-full rounded-md bg-gray-200 flex justify-center items-center`}>
                <img src="/images/headerImage.png" alt="image4" className={`h-full`}/>
            </div>

        </div>
    );
};

export default HeaderHero;