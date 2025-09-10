import React from 'react';

interface Props{
    image:string;
    offerName:string;
    offerDetails:string;
}

const Offers = (props:Props) => {
    return (
       <figure className={`w-1/4 h-full flex justify-center items-center space-x-2`}>
           <img src={props.image} alt={props.offerName} width={30} height={30}/>
           <figcaption className={`space-y-0`}>
                <p className={`text-lg font-medium`}>{props.offerName}</p>
                <p className={`font-light`}>{props.offerDetails}</p>
           </figcaption>
       </figure>
    );
};

export default Offers;