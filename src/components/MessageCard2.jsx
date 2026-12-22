import React from 'react';
import { useNavigate } from 'react-router-dom';

const MessageCard2 = ({ name,status }) => {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl   max-w-md mx-auto my-8 text-center">
            {/* Icon */}
            <div className="w-12 h-12 mb-4 text-amber-500 bg-amber-50 rounded-full flex items-center justify-center">
                <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
            </div>

            {/* Dynamic Message (Prop) */}
            <h3 className="text-lg font-semibold text-gray-800">
                {name}
            </h3>

            <button
                onClick={() => {
                    navigate('/?status=false');
                    localStorage.removeItem("searchData");
                }}
                className='bg-[#FFDDD7] rounded-xl px-4 py-2 mt-4'
            >
                Back To Home
            </button>


        </div>
    );
};

export default MessageCard2;