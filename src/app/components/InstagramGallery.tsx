import React from 'react';

const InstagramGallery = () => {
    return (
        <section className="w-full space-y-8 mb-20">
            <div className="w-full flex flex-col justify-center items-center space-y-4">
                <h1 className="text-4xl font-bold text-gray-900">Follow Us On Instagram</h1>
                <p className="font-light text-center px-48">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquam dolor est facilis, nihil porro quod ut! Adipisci assumenda
                    cupiditate delectus id maxime nesciunt nihil non saepe sunt veritatis. Dolorem, iusto.
                </p>
            </div>

            <div className="w-full grid grid-cols-7 gap-4">
                <img className="object-cover w-full h-full rounded-lg" src="/images/gallery1.png" alt="" />
                <img className="object-cover w-full h-full rounded-lg" src="/images/gallery2.png" alt="" />
                <img className="object-cover w-full h-full rounded-lg" src="/images/gallery3.png" alt="" />
                <img className="object-cover w-full h-full rounded-lg" src="/images/gallery2.png" alt="" />
                <img className="object-cover w-full h-full rounded-lg" src="/images/gallery5.png" alt="" />
                <img className="object-cover w-full h-full rounded-lg" src="/images/gallery6.png" alt="" />
                <img className="object-cover w-full h-full rounded-lg" src="/images/gallery7.png" alt="" />
            </div>
        </section>
    );
};

export default InstagramGallery;