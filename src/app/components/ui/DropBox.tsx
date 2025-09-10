import React from 'react';

interface Props{
    menuName:string;
    children:React.ReactNode;
}

const DropBox = (props:Props) => {

    const [open, setOpen] = React.useState(true);

    return (
        <div className={`w-full h-full`}>
            <div className={`w-full h-1/3 flex justify-between items-center`}>
                <p className={`font-medium text-lg`}>{props.menuName}</p>
                <button onClick={() => setOpen(!open)} className={`w-full h-[20px] hover:cursor-pointer`}>
                    {
                    open?'∇':'∆'
                    }
                </button>
            </div>
            <div className={`${open?'w-full h-2/3 pr-16 font-light':'hidden'}`}>
                {props.children}
            </div>
        </div>
    );
};

export default DropBox;