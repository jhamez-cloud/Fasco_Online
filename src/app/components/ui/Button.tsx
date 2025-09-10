import React from 'react';

interface Props {
    children:string | React.ReactNode;
    onClick:(event:React.MouseEvent<HTMLButtonElement>)=>void;
    buttonSize:string;
}

const Button = (props:Props) => {
    return (
        <button onClick={props.onClick} className={`p-2 text-white bg-black rounded-md text-${props.buttonSize} px-4 hover:scale-110 transition-transform duration-500 `}>
            {props.children}
        </button>
    );
};

export default Button;