import React from 'react';

interface Props{
    image: string;
}

const CheckItemVariants = (props:Props) => {
    return (
        <div className={`w-[70px] h-[70px] rounded-md`} style={{boxShadow:"0 0 10px rgba(0,0,0,0.5)"}}>
            <img src={props.image} alt="" className={`w-full h-full rounded-md`}/>
        </div>
    );
};

export default CheckItemVariants;