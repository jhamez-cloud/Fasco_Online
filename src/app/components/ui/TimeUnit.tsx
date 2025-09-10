import React from "react";

interface Props {
    timeUnit: string;
    unit: string;
}

const TimeUnit = ({ timeUnit, unit }: Props) => {
    return (
        <div className="flex flex-col items-center">
            <span className="flex items-center justify-center w-[60px] h-[60px] rounded-lg text-2xl font-bold text-gray-700 bg-white shadow-md border border-gray-300">
                {timeUnit}
            </span>
            <span className="mt-2 text-sm text-gray-500">
                {unit}
            </span>
        </div>
    );
};

export default TimeUnit;
