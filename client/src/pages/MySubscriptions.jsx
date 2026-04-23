import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { useAppContext } from "../context/useAppContext";
import toast from "react-hot-toast";

const MySubscriptions = () => {
  const { axios, getToken, user } = useAppContext();
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSubs = async () => {
    try {
      const { data } = await axios.get("/api/subscription/user", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) setSubscriptions(data.subscriptions || []);
    } catch (e) {
      console.error(e.message);
    }
  };

  const buyGlobalSubscription = async () => {
    try {
      if (!user) return toast.error("Please login first");
      setLoading(true);
      const { data } = await axios.post(
        "/api/subscription/subscribe",
        { planType: "global_monthly" },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) window.location.href = data.url;
      else toast.error(data.message);
    } catch (e) {
      toast.error(e.response?.data?.message || e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchSubs();
  }, [user]);

  const globalSub = subscriptions.find(s => s.planType === "global_monthly" && s.status === "active");

  return (
    <div className="py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32 bg-white min-h-screen">
      
      {/* HEADER */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-playfair font-black text-gray-900 tracking-tight mb-6">
          Premium <span className="text-indigo-600">Access</span>.
        </h1>
        <p className="text-lg text-gray-500">Manage your existing plans or upgrade to the Global Access Pass for unlimited luxury across India.</p>
      </div>

      {/* GLOBAL SUBSCRIPTION UPGRADE SECTION */}
      {!globalSub ? (
        <div className="max-w-5xl mx-auto mb-24 animate-fade-in">
            <div className="relative overflow-hidden bg-gray-900 rounded-[3rem] p-8 md:p-16 text-white shadow-2xl">
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>

                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Recommended</span>
                            <span className="text-indigo-300 text-xs font-bold uppercase tracking-widest">Global Access Pass</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-playfair font-black mb-6 leading-tight">One Pass. <br />Unlimited Stays.</h2>
                        <ul className="space-y-4 mb-10">
                            {[
                                "Stay at any QuickStay partner hotel across India",
                                "Zero additional booking fees or room charges",
                                "Priority check-in and late check-out",
                                "Exclusive access to airport lounges",
                                "24/7 dedicated concierge support"
                            ].map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                                    <div className="w-5 h-5 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-400 text-[10px] font-black">✓</div>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="w-full lg:w-80 bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/10 flex flex-col items-center text-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-2">Monthly Plan</p>
                        <h3 className="text-5xl font-black mb-1">₹4,999</h3>
                        <p className="text-gray-500 text-xs mb-8">billed monthly, cancel anytime</p>
                        <button 
                            disabled={loading}
                            onClick={buyGlobalSubscription}
                            className="w-full bg-white text-black py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-600 hover:text-white transition-all shadow-xl shadow-black/20"
                        >
                            {loading ? "Processing..." : "Upgrade Now"}
                        </button>
                        <p className="mt-4 text-[9px] text-gray-500 uppercase tracking-widest">Secure Stripe Payment</p>
                    </div>
                </div>
            </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto mb-20">
            <div className="bg-green-50 border border-green-100 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-green-600 rounded-2xl flex items-center justify-center text-white text-4xl shadow-lg shadow-green-100">👑</div>
                    <div>
                        <h3 className="text-2xl font-black text-gray-900 leading-none">Global Access Active</h3>
                        <p className="text-sm text-green-600 font-bold mt-2 uppercase tracking-widest">You are a Premium Member</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Valid Until</p>
                    <p className="text-lg font-black text-gray-900">{new Date(globalSub.endDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                </div>
            </div>
        </div>
      )}

      {/* YOUR SUBSCRIPTIONS LIST */}
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-100">
            <h3 className="text-2xl font-black text-gray-900">Subscription History</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{subscriptions.length} Plans Found</p>
        </div>

        {subscriptions.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
            <p className="text-gray-500 font-bold">No history found.</p>
            <p className="text-sm text-gray-400 mt-1">Start your premium journey with our Global Access Pass.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subscriptions.map((s) => (
              <div key={s._id} className="group bg-white border border-gray-100 rounded-[2.5rem] p-8 hover:shadow-2xl transition-all duration-500 flex flex-col">
                <div className="flex justify-between items-start mb-10">
                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${s.planType === 'global_monthly' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'bg-gray-100 text-gray-500'}`}>
                        {s.planType === 'global_monthly' ? 'Global Pass' : 'Hotel Plan'}
                    </div>
                    <div className="flex flex-col items-end">
                        <span className={`text-[10px] font-black uppercase tracking-widest ${s.status === 'active' ? 'text-green-500' : 'text-gray-400'}`}>{s.status}</span>
                        <div className={`h-1 w-8 rounded-full mt-1 ${s.status === 'active' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                    </div>
                </div>

                <div className="flex-1 mb-8">
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1">Billing Period</p>
                    <div className="flex items-center gap-4">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase">From</p>
                            <p className="text-lg font-black text-gray-900">{new Date(s.startDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
                        </div>
                        <div className="h-8 w-[1px] bg-gray-100"></div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase">To</p>
                            <p className="text-lg font-black text-gray-900">{new Date(s.endDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
                        </div>
                    </div>
                </div>

                <button className="w-full bg-gray-50 group-hover:bg-black group-hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                    View Receipt
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MySubscriptions;
