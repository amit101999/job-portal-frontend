import axios from "axios";
import React, { useState } from "react";
import SubscriptionPage from "./Subscription";

const Payment = () => {
  const [model, setModel] = useState(false);
  const handlePayment = async () => {
    const res = await axios.post(
      ` http://localhost:6500/api/v1/payment/checkout`,
      {},
      { withCredentials: true }
    );
    const orderData = res.data;
    console.log("order data is : ", orderData);

    var options = {
      key: "YOUR_KEY_ID",
      amount: "50000",
      currency: "INR",
      name: "Acme Corp",
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: orderData.id,
      callback_url: `http://localhost:5173/api/v1/payment/success`,
      prefill: {
        email: "amitthakur10sep@gmail.com",
        contact: "+918630912968",
      },
      theme: {
        color: "#3399cc",
      },
    };
    var rzp1 = new Razorpay(options);
  };

  return (
    <div>
      {model && <SubscriptionPage close={setModel} />}
      <button
        className="btn btn-primary p-2 bg-gray-600"
        onClick={() => setModel(true)}
      >
        Upgrade Plan
      </button>
    </div>
  );
};

export default Payment;
