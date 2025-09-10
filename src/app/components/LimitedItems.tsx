import React, {useState} from 'react';
import Button from "@/app/components/ui/Button";
import CountDown from "@/app/components/ui/CountDown";

interface Props {
    timer:React.ReactNode;
}

const LimitedItems = (props:Props) => {

    const [index, setIndex] = useState(0);
    const slides = ["Slide 1", "Slide 2", "Slide 3"];

    const showSlide = (i: number) => {
        if (i < 0) i = slides.length - 1;
        if (i >= slides.length) i = 0;
        setIndex(i);
    };

    return (
        <section className={`w-full h-[500px] pl-32 my-10 flex`}>
            <div className={`w-[30%] h-full flex flex-col space-y-5`}>
                <h1 className={`text-3xl text-gray-600 font-medium`}>Deals Of The Month</h1>
                <p className={`font-light`}>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus commodi exercitationem labore maxime minus molestias quam
                    repudiandae tempore voluptates? Aperiam asperiores corporis doloribus earum enim illum, ipsa obcaecati quidem rem!
                </p>
                <div>
                    <Button children={`BUY NOW`} onClick={()=>{console.log('Buy now')}} buttonSize={`lg`}/>
                </div>
                <div className={`space-y-2`}>
                    <p className={`text-lg font-medium text-gray-600`}>
                        Hurry,Before Its Too Late!
                    </p>
                    {props.timer}
                </div>
            </div>

            <div className="carousel relative overflow-hidden w-[70%] h-full">
                {/* Slide Track */}
                <div
                    className="flex transition-transform duration-500 h-full"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {slides.map((slide, i) => (
                        <div
                            key={i}
                            className="w-[60%] flex-none flex items-center justify-center text-4xl font-bold bg-gray-200"
                        >
                            {slide}
                        </div>
                    ))}
                </div>

                {/* Buttons */}
                <button
                    onClick={() => showSlide(index - 1)}
                    className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
                >
                    ◀
                </button>
                <button
                    onClick={() => showSlide(index + 1)}
                    className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
                >
                    ▶
                </button>

                {/* Indicators */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => showSlide(i)}
                            className={`w-3 h-3 rounded-full ${
                                i === index ? "bg-white" : "bg-gray-400"
                            }`}
                        />
                    ))}
                </div>
            </div>

        </section>
    );
};

export default LimitedItems;