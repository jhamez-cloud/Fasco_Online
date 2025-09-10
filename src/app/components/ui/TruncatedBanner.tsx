import React from 'react';
import Button from "@/app/components/ui/Button";

const TruncatedBanner = () => {
    return (
        <section className="relative w-full min-h-[570px] mb-8 flex overflow-hidden shadow-md">
            {/* Left (Image) */}
            <div className="absolute inset-0 w-[55%] ml-4 flex justify-center">
                <img
                    src="/images/dressDetails.png"
                    alt=""
                    className=""
                />
                <img
                    src="/images/points.png"
                    alt=""
                    className={`absolute object-contain left-10 top-4`}
                />
            </div>
            {/* Right background diagonal (overlaying into left side) */}
            {/* Border layer (black slash behind) */}
            <div
                className="absolute w-[52%] right-0 h-full bg-black z-0"
                style={{
                    clipPath: "polygon(16% 0, 100% 0, 100% 100%, 0 100%)",
                }}
            ></div>
            {/* Main layer (gray slash on top, inset slightly so black shows as border) */}
            <div
                className="absolute w-[52%] right-0 h-full bg-gray-200 z-10"
                style={{
                    clipPath: `polygon(calc(16% + 2px) 0, 100% 0, 100% 100%, 2px 100%)`,
                }}
            ></div>
            {/* Right content (stays rectangular + aligned) */}
            <div className="relative z-10 w-[50%] ml-[55%] h-full flex flex-col justify-around p-8 pl-10 pr-0 space-y-6">
                <p className="font-light text-lg">Women Collection</p>
                <h1 className="text-3xl text-black font-medium">Peaky Blinders</h1>
                <p className="font-bold text-xl underline">Description</p>
                <p className="font-light text-lg text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Accusantium consectetur consequatur corporis dolore facere labore magnam perspiciatis
                    porro quidem reiciendis repellat sequi soluta tenetur,
                    veritatis voluptatum? Eveniet excepturi pariatur sequi.
                </p>
                <p className="text-xl font-bold">
                    size :
                    <select className="ml-2 text-white bg-black p-1 border rounded-2xl">
                        <option value="small">S</option>
                        <option value="medium">M</option>
                        <option value="large">L</option>
                        <option value="extraLarge">XL</option>
                    </select>
                </p>
                <p className="text-xl font-bold">$100.00</p>
                <div className="h-[40px] flex justify-start items-center">
                    <Button
                        children="Buy Now"
                        onClick={() => console.log("Buy Now")}
                        buttonSize="sm"
                    />
                </div>
            </div>
        </section>
    );
};

export default TruncatedBanner;