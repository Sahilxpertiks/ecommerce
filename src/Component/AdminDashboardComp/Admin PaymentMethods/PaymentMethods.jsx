import React, { useState } from "react";
import PaymentMethodCard from "./PaymentmethodCard";

const PaymentMethods = () => {
    const [cashOnDelivery, setCashOnDelivery] = useState(false);

  const paymentMethods = [
    {
      title: "PayPal",
      logo: "https://demo.activeitzone.com/ecommerce_repo/public/assets/img/cards/paypal.png",
      fields: [
        {
          name: "PAYPAL_CLIENT_ID",
          label: "Paypal Client Id",
          placeholder: "Paypal Client Id",
        },
        {
          name: "PAYPAL_CLIENT_SECRET",
          label: "Paypal Client Secret",
          placeholder: "Paypal Client Secret",
        },
      ],
    },
    {
      title: "Stripe",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Stripe_Logo%2C_revised_2016.svg",
      fields: [
        {
          name: "STRIPE_KEY",
          label: "Stripe Key",
          placeholder: "Stripe Key",
        },
        {
          name: "STRIPE_SECRET",
          label: "Stripe Secret",
          placeholder: "Stripe Secret",
        },
      ],
    },
  ];
  return (
    <>
      <div className="flex flex-wrap">
        {paymentMethods.map((method) => (
          <PaymentMethodCard
            key={method.title}
            title={method.title}
            logo={method.logo}
            fields={method.fields}
            onSubmit={(data) => console.log(`${method.title} Data:`, data)}
          />
        ))}

       <div className="flex bg-white gap-6 items-center p-4 bg-gray-50 rounded">
        <span className="font-semibold w-40">Cash on Delivery:</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={cashOnDelivery}
            onChange={() => setCashOnDelivery(!cashOnDelivery)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-[#D10025] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
        </label>
      </div>
      </div>
    </>
  );
};

export default PaymentMethods;
