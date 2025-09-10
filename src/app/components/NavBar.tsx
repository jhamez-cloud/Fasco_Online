import React, {useContext,useState,useEffect,useRef} from 'react';
import NavLink from "@/app/components/ui/NavLink";
import {StateContext} from "@/Context/StateContext";
import Link from "next/link";

interface Props{
    openMiniCart? : () => void;
}

const NavBar = (props:Props) => {

    const context = useContext(StateContext);
    if(!context) {
        throw new Error('No context is provided');
    }

    const {orderItem} = context;

    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLLIElement | null>(null);

    // close when clicking outside
    useEffect(() => {
        function handleDocClick(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleDocClick);
        return () => document.removeEventListener("mousedown", handleDocClick);
    }, []);

    return (
        <div className={`w-full flex py-2 shadow-xl px-36 bg-white fixed top-0 z-40`}>
           <div className={`w-1/4 flex justify-start items-center`}>
               <h1 className={`text-4xl font-semibold`}>FASCO</h1>
           </div>

            <div className="w-1/2 flex justify-center items-center">
                <ul className="w-full flex justify-center space-x-12 text-lg font-semibold">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/Shop">Shop</Link></li>
                    <li><Link href="/Product">Product</Link></li>

                    {/* Pages dropdown */}
                    <li ref={menuRef} className="relative">
                        <button
                            onClick={() => setOpen(v => !v)}
                            aria-expanded={open}
                            className="flex items-center gap-2 cursor-pointer hover:text-gray-500"
                        >
                            Pages ▾
                        </button>

                        <ul
                            className={`absolute ${open ? "block" : "hidden"} z-20 bg-white shadow-md rounded-md mt-2 w-40 text-base font-normal`}
                        >
                            <li className="px-4 py-2 hover:bg-gray-200 border-b-1 border-b-gray-400 w-full h">
                                <Link href="/Cart">Cart</Link>
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-200">
                                <Link href="/CheckOut">CheckOut</Link>
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>

            <div className={`w-1/4 flex justify-end items-center`}>
                <ul className={`w-full flex justify-end items-center space-x-6`}>
                    <li className={`cursor-pointer`}><img src="/icons/lensIcon.png" alt=""/></li>
                    <li className={`cursor-pointer`}><img src="/icons/accountIcon.png" alt=""/></li>
                    <li className={`cursor-pointer`}><img src="/icons/rate.png" alt=""/></li>
                    <li
                        className="relative cursor-pointer"
                        onClick={props.openMiniCart}
                    >
                        <img src="/icons/bagIcon.png" alt="" />
                        {orderItem.length > 0 && (
                            <span className="absolute -top-2 -right-3.5 flex items-center justify-center w-[20px] h-[20px] text-sm text-white bg-red-500 rounded-full">
                                {orderItem.length}
                            </span>
                        )}
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default NavBar;