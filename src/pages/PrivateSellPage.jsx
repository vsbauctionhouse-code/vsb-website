import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { getData } from "country-list";
import { MessageToast } from '../components/Messagetoast';

const PrivateSellPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        categoryId: '',
        description: '',
        country: '',
        origin: '',
        listingPeriod: ''
    });

    const [files, setFiles] = useState([null, null, null, null, null, null]);
    const [loading, setLoading] = useState(false);
    const [savedData, setSavedData] = useState([]);

    const [faqdata, setFaqdata] = useState([]);



    useEffect(() => {
        const fetchFaq = async () => {
            try {

                const response = await axiosInstance.get('/faq');
                const result = response.data.data;

                setFaqdata(result);

            } catch (err) {
                console.log(err);
            }
        };

        fetchFaq();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e, index) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFiles((prevFiles) => {
                const updatedFiles = [...prevFiles];
                updatedFiles[index] = selectedFile;
                return updatedFiles;
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // 1. Initialize multipart/form-data container
        const dataToSend = new FormData();

        // 2. Append all normal text input pairs
        Object.keys(formData).forEach((key) => {
            dataToSend.append(key, formData[key]);
        });
        dataToSend.append('acquiredFrom', formData.origin);


        files.forEach((item) => {


            if (item instanceof File) {
                dataToSend.append('photos', item);
            }
        });



        try {
            setLoading(true);


            const response = await axiosInstance.post('/private-selling', dataToSend, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (response.status === 200 || response.status === 201) {
                //alert("Thank you! Your item details and images have been submitted for review.");
                MessageToast('success',"Thank you! Your item details and images have been submitted for review.")
                setFormData({ name: '', phone: '', email: '', categoryId: '', description: '', country: '', origin: '', listingPeriod: '' });
                setFiles([null, null, null, null, null, null]);
            }
        } catch (err) {
            console.error("Submission failed:", err);
            //alert("Submission error. Please ensure all required fields are complete.");
            MessageToast('error',"Submission error. Please ensure all required fields are complete.")
        } finally {
            setLoading(false);
        }
    };

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get('/category');
            if (response.data && response.data.code === 200) {
                const categories = response.data.data || [];
                setSavedData(categories);


            }
        } catch (err) {
            console.error("category data fetch failure:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);


    const countries = getData();
    return (
        <div className="min-h-screen bg-white text-[#1A1A1A]">
            <header className="bg-gradient-to-b from-[#FFF5F5] to-white py-14 text-center border-b border-gray-100">
                <h1 className="text-4xl font-bold mb-3">Sell Your Item</h1>
                <nav className="text-[13px] font-medium">
                    <span className="text-red-500 cursor-pointer hover:underline">Home</span>
                    <span className="mx-2 text-gray-400">→</span>
                    <span className="text-gray-400">Sell Your Item</span>
                </nav>
            </header>

            <main className="max-w-[1200px] mx-auto px-6 py-16">
                {/* <section className="mb-20">
                    <h2 className="text-3xl font-bold mb-10">
                        How It <span className="text-red-500 underline decoration-1 underline-offset-8">Works</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StepCard step="01" title="Describe The Item" bgColor="bg-[#FDF8F0]" icon="/Icon4.png" desc="Clearly state your pricing structure, payment terms and any additional charges." />
                        <StepCard step="02" title="Upload Photos" bgColor="bg-[#D33D33]" textColor="text-white" icon="/icon1.png" desc="Clearly state your pricing structure, payment terms and any additional charges." />
                        <StepCard step="03" title="Review & Submit" bgColor="bg-[#FEF1F1]" icon="/icon2.png" desc="Clearly state your pricing structure, payment terms and any additional charges." />
                    </div>
                </section> */}

                <div className="flex flex-col lg:flex-row gap-16">
                    <section className="flex-1">
                        <h2 className="text-2xl font-bold mb-8">Sell with <span className="text-red-500">VSB Auction House</span></h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputGroup label="Name" name="name" placeholder="John Doe" value={formData.name} onChange={handleInputChange} />
                                <div>
                                    <label className="block text-xs font-bold mb-2 uppercase tracking-wide text-gray-600">Phone</label>
                                    <input type='phone' maxLength={10} name="phone" placeholder="+91" value={formData.phone} onChange={handleInputChange} className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm outline-none focus:border-red-500 transition-colors placeholder:text-gray-300 text-gray-700" />
                                </div>
                            </div>

                            <InputGroup label="Email" name="email" type="email" placeholder="johndoe@gmail.com" value={formData.email} onChange={handleInputChange} />

                            <div>
                                <label className="block text-xs font-bold mb-2 uppercase">Category</label>
                                <select
                                    name="categoryId"
                                    value={formData.categoryId}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-500 bg-white outline-none focus:border-red-500 transition-colors"
                                >
                                    {savedData.map((item) => (
                                        <option key={item._id} value={item._id}>{item.categoryName}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold mb-2 uppercase">Describe your item</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="4"
                                    placeholder="Tell us about the history, condition, and unique features..."
                                    className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm outline-none focus:border-red-500 transition-colors"
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-xs font-bold mb-2 uppercase">Upload Photos</label>
                                <div className="flex flex-wrap gap-3">
                                    {files.map((file, i) => (
                                        <label key={i} className={`w-16 h-16 border-2 border-dashed rounded flex items-center justify-center cursor-pointer transition-all ${file ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-red-400 hover:bg-gray-50'}`}>
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/*"
                                                onChange={(e) => handleFileChange(e, i)}
                                            />
                                            {file ? (
                                                <span className="text-green-600 text-xs font-bold truncate p-1">✓ Loaded</span>
                                            ) : (
                                                <span className="text-gray-400 text-xl">+</span>
                                            )}
                                        </label>
                                    ))}
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-wider">
                                    Minimum 3 photos required. Include front, back and hallmark details.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputGroup   label="country" name="country" placeholder="Select Country" value={formData.country} onChange={handleInputChange} isSelect  countries={countries} />



                                <InputGroup label="Acquisition Source" name="origin" placeholder="Eg: Estate sale, Gallery" value={formData.origin} onChange={handleInputChange} />
                            </div>

                            <InputGroup label="Antique Listing Period" name="listingPeriod" placeholder="Eg: 1 month, 2 months" value={formData.listingPeriod} onChange={handleInputChange} />

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-black text-white py-4 font-bold text-sm tracking-widest uppercase hover:bg-red-600 transform transition-all active:scale-[0.98] shadow-lg disabled:bg-gray-400"
                            >
                                {loading ? 'Submitting...' : 'Submit Listing'}
                            </button>
                        </form>
                    </section>

                    <aside className="w-full lg:w-[600px]">
                        <div className="border border-gray-100 rounded-xl p-8 bg-white shadow-sm sticky top-8">
                            <h2 className="text-2xl font-bold mb-8">F.A.Q</h2>
                            <div className="divide-y divide-gray-100">
                                {faqdata.map((item) => (
                                    <FaqItem question={item.question} answer={item.answer} />
                                ))
                                }
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

const StepCard = ({ step, title, bgColor, textColor = "text-[#1A1A1A]", icon, desc }) => (
    <div className={`${bgColor} ${textColor} p-8 rounded-md relative overflow-hidden min-h-[220px] transition-transform hover:scale-[1.02] duration-300`}>
        <div className="flex justify-between items-start mb-6">
            <img className="text-3xl" src={icon} alt="icon" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Step {step}</span>
        </div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-xs leading-relaxed opacity-80">{desc}</p>
    </div>
);

const InputGroup = ({ countries = [], label, name, placeholder, value, onChange, type = "text", isSelect = false }) => (
    <div className="w-full">
        <label className="block text-xs font-bold mb-2 uppercase tracking-wide text-gray-600">{label}</label>

        {isSelect ? (
            <select
                name={name}
                value={value}
                onChange={onChange}
                className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 bg-white outline-none focus:border-red-500 transition-colors"
            >
                <option value="">
                    {placeholder}
                </option>

                {countries.map((country) => (
                    <option
                        key={country.code}
                        value={country.name}
                    >
                        {country.name}
                    </option>
                ))}
            </select>
        ) : (
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}

                placeholder={placeholder}
                className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm outline-none focus:border-red-500 transition-colors placeholder:text-gray-300 text-gray-700"

            />
        )}
    </div>
);

const FaqItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="py-4 cursor-pointer group" onClick={() => setIsOpen(!isOpen)}>
            <div className="flex justify-between items-center">
                <span className={`text-[13px] font-medium transition-colors ${isOpen ? 'text-red-500' : 'text-gray-700 group-hover:text-red-500'}`}>
                    {question}
                </span>
                <span className={`text-red-300 transition-transform duration-300 ${isOpen ? 'rotate-45 text-red-500' : 'group-hover:text-red-500'}`}>
                    ⊕
                </span>
            </div>

            <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 mt-3' : 'max-h-0'}`}>
                <p className="text-xs text-gray-500 leading-relaxed">
                    {answer}
                </p>
            </div>
        </div>
    );
};



export default PrivateSellPage;