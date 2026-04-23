import { useAuth, useUser } from "@clerk/clerk-react";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { api } from "../lib/api";

const currencySymbol = import.meta.env.VITE_CURRENCY || "₹";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const currency = currencySymbol;
    const navigate = useNavigate();

    const { user, isLoaded } = useUser();
    const { getToken } = useAuth();

    const [rooms, setRooms] = useState([]);
    const [searchedCities, setSearchedCities] = useState([]);
    const [isOwner, setIsOwner] = useState(false);
    const [showHotelReg, setShowHotelReg] = useState(false);

    const facilityIcons = {
        "Free WiFi": assets.freeWifiIcon,
        "Free Breakfast": assets.freeBreakfastIcon,
        "Room Service": assets.roomServiceIcon,
        "Mountain View": assets.mountainIcon,
        "Pool Access": assets.poolIcon,
    };

    // FETCH USER
    const fetchUser = async () => {
        try {
            const token = await getToken();

            const { data } = await api.get("/api/user", {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (data.success) {
                setIsOwner(data.role === "hotelOwner");
                setSearchedCities(data.recentSearchedCities || []);
            }
        } catch (err) {
            toast.error(err.message);
        }
    };

    // FETCH ROOMS
    const fetchRooms = async () => {
        try {
            const { data } = await api.get("/api/rooms");

            if (data.success) {
                setRooms(data.rooms || []);
            }
        } catch (err) {
            toast.error(err.message);
        }
    };

    useEffect(() => {
        if (isLoaded && user) {
            fetchUser();
        }
        if (isLoaded) {
            fetchRooms();
        }
    }, [isLoaded, user]);

    return (
        <AppContext.Provider value={{
            currency,
            navigate,
            user,
            getToken,
            axios: api,
            rooms,
            setRooms,
            searchedCities,
            setSearchedCities,
            isOwner,
            setIsOwner,
            showHotelReg,
            setShowHotelReg,
            facilityIcons,
            fetchRooms
        }}>
            {children}
        </AppContext.Provider>
    );
};

export default AppContext;