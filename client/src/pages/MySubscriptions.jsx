import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { useAppContext } from "../context/useAppContext";
import toast from "react-hot-toast";

const MySubscriptions = () => {
  const { axios, getToken, user } = useAppContext();
  const [subscriptions, setSubscriptions] = useState([]);

  const fetchSubs = async () => {
    try {
      const { data } = await axios.get("/api/subscription/user", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) setSubscriptions(data.subscriptions || []);
      else toast.error(data.message);
    } catch (e) {
      toast.error(e.response?.data?.message || e.message);
    }
  };

  useEffect(() => {
    if (user) fetchSubs();
  }, [user]);

  return (
    <div className="py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32">
      <Title
        title="My Subscriptions"
        subTitle="View your active hotel subscriptions"
        align="left"
      />

      <div className="max-w-5xl mt-8 w-full text-gray-800">
        {subscriptions.length === 0 ? (
          <p className="text-gray-500">No subscriptions found.</p>
        ) : (
          <div className="space-y-4">
            {subscriptions.map((s) => (
              <div
                key={s._id}
                className="border border-gray-300 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2"
              >
                <div>
                  <p className="font-medium">Hotel ID: {s.hotelId}</p>
                  <p className="text-sm text-gray-500">Status: {s.status}</p>
                </div>
                <div className="text-sm text-gray-600">
                  <div>Start: {new Date(s.startDate).toDateString()}</div>
                  <div>Expiry: {new Date(s.endDate).toDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MySubscriptions;

