import React, { useState } from "react";
import PaymentMethodCard from "./PaymentmethodCard";

const AfricanPaymentGateways = () => {

  const paymentMethods = [
    {
      title: "Flutterwave",
      logo: "https://demo.activeitzone.com/ecommerce_repo/public/assets/img/cards/paypal.png",
      fields: [
        {
          name: "FLW_PUBLIC_KEY",
          label: "FLW_PUBLIC_KEY",
          placeholder: "FLW_PUBLIC_KEY",
        },
        {
          name: "FLW_SECRET_KEY",
          label: "FLW_SECRET_KEY",
          placeholder: "FLW_SECRET_KEY",
        },
        {
          name: "FLW_SECRET_HASH",
          label: "FLW_SECRET_HASH",
          placeholder: "FLW_SECRET_HASH",
        },
       {
          name: "FLW_PAYMENT_CURRENCY_CODE",
          label: "FLW_PAYMENT_CURRENCY_CODE",
          placeholder: "FLW_PAYMENT_CURRENCY_CODE",
        },
        

      ],
    },
    {
      title: "Payfast",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Stripe_Logo%2C_revised_2016.svg",
      fields: [
        {
          name: "PAYFAST_MERCHANT_ID",
          label: "PAYFAST_MERCHANT_ID",
          placeholder: "PAYFAST_MERCHANT_ID",
        },
        {
          name: "PAYFAST_MERCHANT_KEY",
          label: "PAYFAST_MERCHANT_KEY",
          placeholder: "PAYFAST_MERCHANT_KEY",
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

        
      </div>
    </>
  );
};

export default AfricanPaymentGateways;
