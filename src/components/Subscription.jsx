import React from "react";
import { Check, Crown } from "lucide-react";

const SubscriptionPage = () => {
  const handleSubscribe = (plan) => {
    alert(`Subscribed to ${plan}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select the perfect plan to accelerate your career journey
          </p>
        </div>

        {/* Plans Container */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Base Plan (Free) - Active */}
          <div className="relative bg-white rounded-2xl shadow-lg border-2 border-blue-200 p-8 transition-all duration-300 hover:shadow-xl">
            {/* Active Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                Active Plan
              </span>
            </div>

            <div className="pt-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Base Plan</h2>
                <div className="text-right">
                  <span className="text-3xl font-bold text-gray-900">Free</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Job portal access</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Search & browse applications
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Apply applications</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Edit profile page</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="bg-blue-50 text-blue-700 text-center py-3 px-4 rounded-lg font-medium">
                  Current Plan
                </div>
              </div>
            </div>
          </div>

          {/* Premium Plan */}
          <div className="relative bg-white rounded-2xl shadow-lg border border-gray-200 p-8 transition-all duration-300 hover:shadow-xl hover:border-purple-200">
            {/* Premium Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center space-x-1">
                <Crown className="w-4 h-4" />
                <span>Premium</span>
              </span>
            </div>

            <div className="pt-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Premium Plan
                </h2>
                <div className="text-right">
                  <span className="text-3xl font-bold text-gray-900">$10</span>
                  <span className="text-gray-600 text-base">/month</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">All Base Plan features</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Real-time application tracking
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Real-time chat with recruiter
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={() => handleSubscribe("Premium Plan")}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 hover:from-purple-700 hover:to-pink-700 hover:shadow-lg transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-200"
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Upgrade or downgrade your plan anytime. No hidden fees.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;
