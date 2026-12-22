import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import parse from 'html-react-parser';
import Preloader from '../others/Preloader';

const TermsAndConditions = () => {
    const [data, setData] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axiosInstance.get('terms-and-condition');
                // Adjust based on your API response structure, e.g., res.data.content
                setData(res.data.data.description); 
            } catch (err) {
                console.error(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData(); // Don't forget to call the function!
    }, []);

    return (
        <div>
            {loading ? (
                <Preloader/>
            ) : (
                <>
                <div className='mt-8'>
                    <h2 className=' text-2xl  md:text-4xl text-center underline '>Terms And Conditions</h2>
                    
                </div>
                <div className=' p-4 md:p-24' >
                    {/* Render your data here */}
                    {parse(data)}
                </div>
                </>
            )}
        </div>
    );
};

export default TermsAndConditions;