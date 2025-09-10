import React from 'react';
import Button from "@/app/components/ui/Button";

const SubscribePanel = () => {
    return (
        <section  className={`w-full mb-5 px-32 pb-3 flex border-b-2 border-gray-300`}>
            <div className={`w-1/4 h-[600px]`}>
                <img src="/images/subscribeImage1.png" alt="" className={`w-full h-full`} />
            </div>
            <div className={`w-1/2 h-[600px] flex flex-col items-center space-y-4`}>
                <div className={`w-full h-[40%] rounded-lg shadow-2xl mt-20 flex flex-col space-y-4`}>
                    <div className={`w-full p-4 flex flex-col items-center space-y-4`}>
                        <h1 className={`text-3xl font-bold text-gray-900`}>Subscribe To Our News Letter</h1>
                        <p className={`font-light text-lg text-center`}>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                            Cum eveniet molestiae soluta suscipit. Asperiores aspernatur maxime repellat sed!
                            Asperiores at minima natus nemo perferendis quae similique soluta sunt vitae voluptatum?
                        </p>
                    </div>
                    <a href={`mailto:jameskekeli12@gmail.com`} className={`pl-8 text-lg text-gray-600 font-semibold`}>miachael@ymail.com</a>
                </div>
                <div className={`w-full h-[50px] flex justify-center items-center mr-4`}>
                    <Button children={`Subscribe Now`} onClick={()=>{console.log('Subscribe' +
                        ' Now')}} buttonSize={`lg`}/>
                </div>
            </div>
            <div className={`w-1/4 h-[600px]`}>
                <img src="/images/subscribeImage2.png" alt="" className={`w-full h-full`} />
            </div>
        </section>
    );
};

export default SubscribePanel;