import React from 'react';
import Link from "next/link";

const Footer = () => {
    return (
        <footer className={`w-full h-[50px] space-y-8 px-32`}>
            <div className={`w-full flex items-center justify-between`}>
                <h1 className={`w-1/6 text-3xl text-gray-600 font-semibold`}>FASCO</h1>
                <ul className={`w-3/6 flex justify-around`}>
                    <li className={`text-gray-600 font-medium`}><Link href={'/'}>Support Center</Link></li>
                    <li className={`text-gray-600 font-medium`}><Link href={'/'}>Invoicing</Link></li>
                    <li className={`text-gray-600 font-medium`}><Link href={'/'}>Contracts</Link></li>
                    <li className={`text-gray-600 font-medium`}><Link href={'/'}>Blog</Link></li>
                    <li className={`text-gray-600 font-medium`}><Link href={'/'}>Careers</Link></li>
                    <li className={`text-gray-600 font-medium`}><Link href={'/'}>FAQ,s</Link></li>
                </ul>
            </div>
            <div className={`w-full flex justify-center pb-4`}>
                <p className={`text-gray-600 font-medium`}>Copyright &copy; 2022 Xpro. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;