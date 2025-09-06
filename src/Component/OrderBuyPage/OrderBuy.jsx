import React from "react";
import Accordion from "../AccordionComp/Accordion";
import { MdOutlineSecurity } from "react-icons/md";
import OrderLogin from "./OrderLogin";
import SavedAddress from "../EditProfileComp/SavedAddres";
import SelectedProduct from "../EditProfileComp/SelectedProduct";
import PaymentOptions from "../EditProfileComp/PaymentOptions";

const OrderBuy = () => {
  const accordionData = [
    {
      title: "Login Or Signup",
      content:<OrderLogin/>
    },
    {
      title: "Delivery Address",
      content: <SavedAddress/>
    },
    {
      title: "Order Summary",
      content:<SelectedProduct />
    },
    {
      title: "Payment Option",
      content:<PaymentOptions/>
    },
  ];

  return (
    <div className="max-w-6xl my-12 bg-white  mx-auto px-4 py-6 flex gap-4  justify-between items-start  ">
      <div className="w-[75%] ">
        <Accordion data={accordionData} />
      </div>
      <div className="w-[25%] flex items-center space-x-2">
      <MdOutlineSecurity size={50}/>

        <span className="text-sm text-gray-700">
          Safe and Secure Payments. Easy returns. 100% Authentic products.
        </span>
      </div>
    </div>
  );
};

export default OrderBuy;
