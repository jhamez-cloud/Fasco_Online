import React from 'react';
import Stars from "@/app/components/ui/stars";

interface Props {
    image:string;
    comment:string;
    rating:number;
    name:string;
    job:string;
}

const CustomerCard = (props:Props) => {
    return (
        <div className={`w-[80%] h-[85%] bg-white p-8 shadow-xl rounded-md border border-gray-200 flex items-center space-x-8`} style={{boxShadow:'0px 5px 10px rgba(0,0,0,0.5)'}}>
            <div className={`w-[40%] h-full relative before:absolute before:w-full before:h-full before:top-3 before:-left-3 before:-z-30  before:content-[""] before:bg-gray-300`}>
                <img src={props.image} alt={props.name} className={`w-full h-full z-30`}/>
            </div>
            <div className={`w-[60%] h-full flex flex-col justify-between space-y-2`}>
                <p className={`font-light`}>'{props.comment}</p>
                <Stars rating={props.rating}/>
                <hr/>
                <h1 className={`text-2xl font-bold text-gray-900`}>{props.name}</h1>
                <p className={`font-light`}>{props.job}</p>
            </div>
        </div>
    );
};

export default CustomerCard;