import { useState, useMemo } from "react";
import { useAppContext } from "../context/useAppContext";
import toast from "react-hot-toast";
import { assets } from "../assets/assets";
import { indiaData } from "../assets/indiaStatesCities";
import Select from "react-select";

const HotelReg = () => {
    const { setShowHotelReg, axios, getToken, setIsOwner, fetchRooms } = useAppContext();

    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [contact, setContact] = useState("");
    const [selectedState, setSelectedState] = useState(null);
    const [selectedCity, setSelectedCity] = useState(null);
    const [manualCity, setManualCity] = useState("");
    const [isManualCity, setIsManualCity] = useState(false);

    const stateOptions = useMemo(() =>
        Object.keys(indiaData).map(state => ({ value: state, label: state })),
        []);

    const cityOptions = useMemo(() => {
        if (!selectedState) return [];
        return indiaData[selectedState.value].map(city => ({ value: city, label: city }));
    }, [selectedState]);

    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault();
            const cityValue = isManualCity ? manualCity : selectedCity?.value;
            if (!selectedState) return toast.error("Please select a state");
            if (!cityValue) return toast.error("Please select or enter a city");

            const { data } = await axios.post(`/api/hotels/`,
                { name, contact, address, city: cityValue, state: selectedState.value },
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            );

            if (data.success) {
                toast.success(data.message);
                setIsOwner(true);
                await fetchRooms();
                setShowHotelReg(false);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div onClick={() => setShowHotelReg(false)} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row max-w-5xl w-full overflow-hidden animate-fade-in">
                
                {/* LEFT: PREMIUM IMAGE */}
                <div className='hidden md:block md:w-1/2 relative'>
                    <img 
                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000" 
                        alt="Join QuickStay" 
                        className='w-full h-full object-cover' 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12">
                        <h2 className="text-4xl font-playfair font-black text-white leading-tight">Partner with India's <br /> Luxury Leader.</h2>
                        <p className="text-gray-300 mt-4 text-sm font-medium">Join 500+ premium properties growing with QuickStay.</p>
                    </div>
                </div>

                {/* RIGHT: FORM */}
                <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-[90vh]">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h3 className="text-2xl font-black text-gray-900">List Your Hotel</h3>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Start your journey today</p>
                        </div>
                        <button onClick={() => setShowHotelReg(false)} className='w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-all'>
                            <img src={assets.closeIcon} alt="close" className='h-3 w-3 opacity-50' />
                        </button>
                    </div>

                    <form onSubmit={onSubmitHandler} className="flex flex-col gap-5">
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Hotel Name</label>
                            <input onChange={(e) => setName(e.target.value)} value={name} placeholder="e.g. The Royal Plaza" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-500 transition-all text-sm font-bold" type="text" required />
                        </div>

                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Contact Number</label>
                            <input onChange={(e) => setContact(e.target.value)} value={contact} placeholder="+91 99999 00000" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-500 transition-all text-sm font-bold" type="text" required />
                        </div>

                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Full Address</label>
                            <textarea rows="2" onChange={(e) => setAddress(e.target.value)} value={address} placeholder="Street, Landmark, Area..." className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-500 transition-all text-sm font-bold resize-none" required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">State</label>
                                <Select
                                    options={stateOptions}
                                    value={selectedState}
                                    onChange={(opt) => { setSelectedState(opt); setSelectedCity(null); }}
                                    placeholder="Search..."
                                    className="text-sm font-bold"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">City</label>
                                    <button type="button" onClick={() => setIsManualCity(!isManualCity)} className="text-[8px] font-black text-indigo-500 uppercase tracking-tighter hover:underline">Manual</button>
                                </div>
                                {isManualCity ? (
                                    <input onChange={(e) => setManualCity(e.target.value)} value={manualCity} placeholder="Enter City" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 outline-none focus:border-indigo-500 transition-all text-sm font-bold" type="text" required />
                                ) : (
                                    <Select options={cityOptions} value={selectedCity} onChange={(opt) => setSelectedCity(opt)} placeholder="Search..." isDisabled={!selectedState} className="text-sm font-bold" />
                                )}
                            </div>
                        </div>

                        <button className="bg-indigo-600 hover:bg-black text-white w-full py-5 rounded-2xl transition-all shadow-xl shadow-indigo-100 mt-4 font-black uppercase tracking-widest text-xs">
                            Confirm Registration
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default HotelReg;
