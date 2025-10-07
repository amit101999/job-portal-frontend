import React from "react";
import { Check, Crown, X } from "lucide-react";
import axios from "axios";

const SubscriptionPage = ({ close }) => {
  const handlePayment = async () => {
    try {
      const res = await axios.post(
        `http://localhost:6500/api/v1/payment/checkout`,
        {},
        { withCredentials: true }
      );
      const orderData = res.data.order;
      console.log("order data is : ", orderData);

      console.log(res);
      var options = {
        key: "rzp_test_RDWK5lu2pHRzC4",
        amount: orderData.amount,
        currency: "INR",
        name: "Acme Corp",
        description: "Test Transaction",
        image: "https://example.com/your_logo",
        order_id: orderData.id,
        callback_url: `http://localhost:6500/api/v1/payment/verifyPayment`,
        prefill: {
          email: "amitthakur10sep@gmail.com",
          contact: "+918630912968",
        },
        theme: {
          color: "#3399cc",
        },
      };
      var rzp1 = new Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment initialization failed. Please try again.");
    }
  };

  const handleSubscribe = (plan) => {
    if (plan === "Premium Plan") {
      handlePayment();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[95vh] overflow-y-auto relative shadow-2xl">
        {/* Close Button */}
        <button
          onClick={() => close(false)}
          className="absolute top-6 right-6 z-10 bg-gray-50 hover:bg-gray-100 rounded-full p-2.5 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="px-8 py-10 sm:px-12 sm:py-12">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-3 tracking-tight">
              Subscription Plans
            </h1>
            <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
              Choose the plan that fits your career goals
            </p>
          </div>

          {/* Plans Container */}
          <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Base Plan (Free) - Active */}
            <div className="relative bg-white rounded-2xl border-2 border-blue-100 p-8 sm:p-10 transition-all duration-300">
              {/* Active Badge */}
              <div className="absolute -top-3 left-8">
                <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-medium shadow-sm">
                  CURRENT PLAN
                </span>
              </div>

              <div className="pt-2">
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Base Plan
                  </h2>
                  <div className="flex items-baseline">
                    <span className="text-2xl font-light text-gray-900">
                      Free
                    </span>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex items-start space-x-4">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">
                      Job portal access
                    </span>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">
                      Search & browse applications
                    </span>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">
                      Apply applications
                    </span>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">
                      Edit profile page
                    </span>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <div className="bg-blue-50 text-blue-700 text-center py-3.5 px-4 rounded-xl text-sm font-medium">
                    Active
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Plan */}
            <div className="relative bg-white rounded-2xl border border-gray-100 p-8 sm:p-10 transition-all duration-300 hover:border-gray-200 hover:shadow-sm">
              {/* Premium Badge */}
              <div className="absolute -top-3 left-8">
                <span className="bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium shadow-sm flex items-center space-x-1.5">
                  <Crown className="w-3 h-3" />
                  <span>PREMIUM</span>
                </span>
              </div>

              <div className="pt-2">
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Premium Plan
                  </h2>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-2xl font-light text-gray-900">
                      $10
                    </span>
                    <span className="text-gray-500 text-sm">/month</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex items-start space-x-4">
                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-gray-600" />
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">
                      All Base Plan features
                    </span>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-gray-600" />
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">
                      Real-time application tracking
                    </span>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-gray-600" />
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">
                      Real-time chat with recruiter
                    </span>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <button
                    onClick={() => handleSubscribe("Premium Plan")}
                    className="w-full bg-gray-900 text-white py-3.5 px-6 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
                  >
                    Subscribe Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-12">
            <p className="text-gray-400 text-xs">
              Cancel or change your plan anytime
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;
