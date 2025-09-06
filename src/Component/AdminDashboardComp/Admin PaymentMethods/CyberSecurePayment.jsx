import React, { useState } from "react";
import PaymentMethodCard from "./PaymentmethodCard";

const CyberSecurePayment = () => {
  const [cashOnDelivery, setCashOnDelivery] = useState(false);

  const paymentMethods = [
    {
      title: "Cybersource",
      logo: "https://demo.activeitzone.com/ecommerce_repo/public/assets/img/cards/paypal.png",
      fields: [
        {
          name: "Cybersource Secret Key",
          label: "Cybersource Secret Key",
          placeholder: "Cybersource Secret Key",
        },
        {
          name: "Cybersource Access Key",
          label: "Cybersource Access Key",
          placeholder: "Cybersource Access Key",
        },
        {
          name: " Cybersource Profile Id",
          label: " Cybersource Profile Id",
          placeholder: " Cybersource Profile Id",
        },
       {
          name: "Cybersource URL",
          label: "Cybersource URL",
          placeholder: "Cybersource URL",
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

export default CyberSecurePayment;
