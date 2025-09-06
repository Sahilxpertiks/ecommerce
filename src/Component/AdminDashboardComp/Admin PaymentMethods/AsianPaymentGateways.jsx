import React, { useState } from "react";
import PaymentMethodCard from "./PaymentmethodCard";

const AsianPaymentGateways = () => {
  const [cashOnDelivery, setCashOnDelivery] = useState(false);

  const paymentMethods = [
    {
      title: "Paytm",
      logo: "https://demo.activeitzone.com/ecommerce_repo/public/assets/img/cards/paypal.png",
      fields: [
        {
          name: "PAYTM ENVIRONMENT",
          label: "PAYTM ENVIRONMENT",
          placeholder: "PAYTM ENVIRONMENT",
        },
        {
          name: "PAYTM MERCHANT ID",
          label: "PAYTM MERCHANT ID",
          placeholder: "PAYTM MERCHANT ID",
        },
        {
          name: " PAYTM MERCHANT KEY",
          label: "PAYTM MERCHANT KEY",
          placeholder: " PAYTM MERCHANT KEY",
        },
       {
          name: "PAYTM MERCHANT WEBSITE",
          label: "PAYTM MERCHANT WEBSITE",
          placeholder: "PAYTM MERCHANT WEBSITE",
        },
        {
          name: "PAYTM CHANNEL",
          label: "PAYTM CHANNEL",
          placeholder: "PAYTM CHANNEL",
        },
        {
          name: "PAYTM INDUSTRY TYPE",
          label: "PAYTM INDUSTRY TYPE",
          placeholder: "PAYTM INDUSTRY TYPE",
        },

      ],
    },
    {
      title: "ToyyibPay",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Stripe_Logo%2C_revised_2016.svg",
      fields: [
        {
          name: "TOYYIBPAY KEY",
          label: "TOYYIBPAY KEY",
          placeholder: "STOYYIBPAY KEY",
        },
        {
          name: "TOYYIBPAY CATEGORY",
          label: "TOYYIBPAY CATEGORY",
          placeholder: "TOYYIBPAY CATEGORY",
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

export default AsianPaymentGateways;
