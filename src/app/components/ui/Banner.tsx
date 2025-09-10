import React from 'react';
import Offers from "@/app/components/ui/Offers";

const Banner = () => {
    return (
        <section className={`w-full h-[100px] px-32  flex items-center justify-between mb-16`}>
            <Offers image={`/icons/quality.png`} offerName={`High Quality`} offerDetails={`Crafted from top materials`}/>
            <Offers image={`/icons/warranty.png`} offerName={`Warranty Protection`} offerDetails={`Over 2 years`}/>
            <Offers image={`/icons/shipping.png`} offerName={`Free Shipping`} offerDetails={`Order over $150`}/>
            <Offers image={`/icons/support.png`} offerName={`24/7 Support`} offerDetails={`Dedicated support`}/>
        </section>
    );
};

export default Banner;