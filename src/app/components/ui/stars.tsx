import React from 'react';

interface Props {
    rating : number;
}

const Stars = ({rating}:Props) => {

    const stars = Array.from({length: rating},(_,index)=>(
        <img
            key={index}
            src="/icons/star.png"
            alt="star"
            width={20}
            height={20}
            className={`mr-1`}
        />

    ));

    return (
        <div className={`flex`}>
            {stars}
        </div>
    );
};

export default Stars;