import React from 'react';
import Stars from "@/app/components/ui/stars";

interface Props{
    image: string;
    name:string;
    fashionDesigner:string;
    price:number;
    customerReview:string;
    stars:number;
    availability?:number | undefined;
}

const FashionCard = (props:Props) => {
    return (
       <figure
           className={`shopCard col-span-1 p-6 pb-8 shadow-md border border-gray-300 rounded-md flex flex-col justify-center hover:scale-110 transition-transform duration-500`}
           style={{ boxShadow: "0 0 10px rgba(0,0,0,0.5)"}}
       >
           <img src={props.image} alt={props.name}/>
           <figcaption className={`pt-2 w-full flex flex-col justify-between space-y-4`}>
                <div className={`w-full h-[40px] flex flex-col justify-center -space-y-1.5`}>
                    <div className={`w-full flex justify-between`}>
                        <p className={`text-xl font-medium text-gray-600`}>{props.name}</p>
                        <Stars rating={props.stars}/>
                    </div>
                    <p className={`text-sm font-light`}>{props.fashionDesigner}</p>
                </div>

               <div className={`w-full h-[40px] flex flex-col justify-between space-y-2.5`}>
                   <p className={`font-light`}>({props.customerReview}) Customer Reviews</p>
                   <div className={`w-full flex justify-between`}>
                       <p className={`text-xl font-medium text-gray-900`}>${props.price}</p>
                       <p className={`${props.availability > 20?'text-green-500':'text-red-500'} text-lg font-normal`}>{props.availability > 20?`Item Available`:`Almost Sold Out`}</p>
                   </div>
               </div>
           </figcaption>
       </figure>
    );
};

export default FashionCard;