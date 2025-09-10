// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow,Navigation} from "swiper/modules";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation'

import CustomerCard from "@/app/components/CustomerCard";

const customers = [
    {
        rating: 5,
        name: "Charlotte Linlin",
        image: "/images/profile3.jpeg",
        job: "Civil Engineer",
        comment: `Short review text...`
    },
    {
        rating: 4,
        name: "James Kekeli",
        image: "/images/profile1.jpeg",
        job: "Developer",
        comment: `Lorem ipsum dolor sit amet, consectetur `
    },
    {
        rating: 5,
        name: "Don Quixote",
        image: "/images/profile2.jpeg",
        job: "Designer",
        comment: `Another review text here...`
    },
    {
        rating: 3,
        name: "Michael",
        image: "/images/customer2.png",
        job: "Marketer",
        comment: `Short review text...`
    },
    {
        rating: 4,
        name: "Hancock",
        image: "/images/profile3.jpeg",
        job: "Civil Engineer",
        comment: `Short review text...`
    },
    // Add more...
];

export default function CustomerSwiper() {
    return (
        <div className="w-full px-24 flex flex-col items-center"> {/* wider container */}
            <Swiper
                modules={[EffectCoverflow,Navigation]}
                effect="coverflow"
                grabCursor
                centeredSlides
                slidesPerView={3}
                spaceBetween={-180} // overlap center with sides
                coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 200,
                    modifier: 2,
                    slideShadows: false,
                }}
                navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                }}
                className="w-full"
            >
                {customers.map((c, i) => (
                    <SwiperSlide key={i} className="w-[400px]"> {/* wider slides */}
                        <CustomerCard {...c} />
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className="flex justify-center gap-6 mt-6">
                <button className="custom-prev bg-white w-[50px] h-[50px] text-xl font-bold rounded-full hover:bg-gray-300" style={{boxShadow:"0 0 10px rgba(0,0,0,0.5)"}}>
                    {`<`}
                </button>
                <button className="custom-next bg-white w-[50px] h-[50px] text-xl font-bold rounded-full hover:bg-gray-300" style={{boxShadow:"0 0 10px rgba(0,0,0,0.5)"}}>
                    {`>`}
                </button>
            </div>
        </div>
    );
}
