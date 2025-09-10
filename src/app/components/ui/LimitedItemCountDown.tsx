import React, {useState,useEffect} from 'react';

interface Props {
    daysLeft: number;
}

const LimitedItemCountDown = (props:Props) => {
    const [timeLeft, setTimeLeft] = useState<number>(props.daysLeft * 60 * 60 * 24);

    useEffect(() => {
        const interval = setInterval(()=>{
            setTimeLeft(prev=>(prev > 0?prev - 1:0))
        },1000);

        return () => clearInterval(interval);
    },[])

    const daysLeft = Math.floor(timeLeft / (60*60*24));
    const hoursLeft = Math.floor((timeLeft % (60*60*24))/3600);
    const minutesLeft = Math.floor((timeLeft % 3600)/60);
    const secondsLeft = Math.floor(timeLeft % 60);

    return (
        <div className={`text-xl font-bold`}>
            <span>{`${daysLeft<10?`0${daysLeft}`:daysLeft} : `}</span>
            <span>{`${hoursLeft<10?`0${hoursLeft}`:hoursLeft} : `}</span>
            <span>{`${minutesLeft<10?`0${minutesLeft}`:minutesLeft} : `}</span>
            <span>{`${secondsLeft<10?`0${secondsLeft}`:secondsLeft}`}</span>
        </div>
    );
};

export default LimitedItemCountDown;