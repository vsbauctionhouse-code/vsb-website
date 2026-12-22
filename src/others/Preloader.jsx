import React, { useState, useEffect } from 'react';

const Preloader = ({ onLoadingComplete }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time (e.g., 2 seconds or wait for window load)
        const timer = setTimeout(() => {
            setIsLoading(false);
            if (onLoadingComplete) onLoadingComplete();
        }, 2000);

        return () => clearTimeout(timer);
    }, [onLoadingComplete]);

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-700">
            {/* Logo / Brand Animation container */}
            <div className='flex flex-col justify-center items-center'>
                
                <div className="flex items-center space-x-1 text-sm font-extrabold tracking-wide animate-pulse">
                    <img src='/VSB auction house logo (6).png' alt='logo' className="h-24 " />
                </div>
            </div>
            {/* Loading Spinner / Bar */}
            <div className="mt-2 w-24 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-600 animate-[loadingBar_1.5s_ease-in-out_infinite]" />
            </div>

            {/* Tailwind custom keyframes style helper */}
        <style>{`
        @keyframes loadingBar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
        </div>
    );
};

export default Preloader;