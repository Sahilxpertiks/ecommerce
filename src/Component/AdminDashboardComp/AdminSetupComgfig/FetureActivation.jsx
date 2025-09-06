import React from "react";
import ActivationCards from "./ActivationCard";

const FetureActivation = () => {
  const activationData = [
    {
      id: "FORCE_HTTPS",
      label: "HTTPS Activation",
      checked: true,
    },
    {
      id: "maintenance_mode",
      label: "Maintenance Mode Activation",
      checked: false,
    },
    {
      id: "disable_image_optimization",
      label: "Disable image encoding?",
      checked: true,
    },
  ];
  const activationDataone = [
  {
    id: "vendor_system_activation",
    label: "Vendor System Activation",
    checked: true,
  },
  {
    id: "classified_product",
    label: "Classified Product",
    checked: false,
  },
  {
    id: "wallet_system_activation_1",
    label: "Wallet System Activation",
    checked: true,
    data: "After activating this option, admin approval is required for seller products.",
  },
  {
    id: "vendor_system_activation_2",
    label: "Vendor System Activation",
    checked: true,
  },
  {
    id: "classified_new_product",
    label: "Classified New Product",
    checked: false,
    data: "After activating this option, admin approval is required for seller products.",
  },
  {
    id: "wallet_system_activation_2",
    label: "Wallet System Activations",
    checked: true,
    data: "After activating this option, admin approval is required for seller products.",
  },
  {
    id: "classify_products",
    label: "Classify Products",
    checked: false,
    data: "After activating this option, admin approval is required for seller products.",
  },
  {
    id: "wallet_system_activate",
    label: "Wallet System Activate",
    checked: true,
    data: "After activating this option, admin approval is required for seller products.",
  },
];


  return (
    <div>
      <h2 className="text-xl text-gray-600 font-medium mb-2  text-center">
        {" "}
        System
      </h2>
      <ActivationCards settingsList={activationData} />

      <h2 className="text-xl text-gray-600 font-medium mb-2  text-center">
        {" "}
        Business Related
      </h2>
      <ActivationCards settingsList={activationDataone} />
    </div>
  );
};

export default FetureActivation;
