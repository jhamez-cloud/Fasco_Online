import React, {useEffect, useState} from 'react';
import TimeUnit from "@/app/components/ui/TimeUnit";

const CountDown = () => {

    const [time, setTime] = useState<number>((5 * 24 * 60 * 60) + (6 * 60 * 60) + (3 * 60) + 20);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer); // cleanup
    }, []);

    const days = Math.floor(time / (24 * 60 * 60)).toString();
    const hours = Math.floor((time % (24 * 60 * 60)) / (60 * 60)).toString();
    const minutes = Math.floor((time % (60 * 60)) / 60).toString();
    const seconds = (time % 60).toString();

    return (
        <div className={`flex justify-start space-x-4`}>
            <TimeUnit timeUnit={`${days}`} unit={`Days`}/>
            <TimeUnit timeUnit={`${hours}`} unit={`Hours`}/>
            <TimeUnit timeUnit={`${minutes}`} unit={`Minutes`}/>
            <TimeUnit timeUnit={`${seconds}`} unit={`Seconds`}/>
        </div>
    );
};

export default CountDown;