import React from 'react';

const PriceDetails = ({ data }) => {


  const parsePrice = (price) => {
    if (typeof price === 'string') {
      return parseFloat(price.replace(/[^0-9.]/g, '')) || 0;
    }
    return price || 0;
  };
  // Calculate total original price, total discounted price, and delivery charges
 
const totalOriginalPrice = data.reduce((acc, item) => acc + parsePrice(item.price), 0);
const totalDiscountedPrice = data.reduce((acc, item) => acc + parsePrice(item.less), 0);
const totalDeliveryCharges = data.reduce((acc, item) => acc + parsePrice(item.deliveryCharge), 0);

const discount = totalDiscountedPrice;
  const protectFee = 19;
  const totalAmount = totalOriginalPrice + protectFee; // assuming delivery is free

  return (
    <div className="border bg-white rounded-md p-4 space-y-4 shadow-sm">
      {/* Title */}
      <span className="text-lg font-semibold">Price Details</span>

      {/* Price Breakdown */}
      <div className="space-y-2 text-sm">
        {/* Price (x items) */}
        <div className="flex justify-between">
          <div>Price ({data.length} items)</div>
          <div>₹{totalOriginalPrice}</div>
        </div>

        {/* Discount */}
        <div className="flex justify-between">
          <div>Discount</div>
          <div className="text-green-600">− ₹{discount}</div>
        </div>

        {/* Delivery Charges */}
        <div className="flex justify-between">
          <div>Delivery Charges</div>
          <div className="flex flex-col items-end">
            <span className="line-through text-gray-500">₹4{totalDeliveryCharges}</span>
            <span className="text-green-600">Free</span>
          </div>
        </div>

        {/* Protect Promise Fee */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <span>Protect Promise Fee</span>
            <img
              src="https://rukminim2.flixcart.com/www/16/16/promos/12/06/2023/d08c56e9-603b-4316-88cd-2184e1a4abcd.png?q=50"
              alt="Protect Promise"
              className="w-4 h-4"
            />
          </div>
          <div>₹{protectFee}</div>
        </div>
      </div>

      {/* Total Amount */}
      <div className="border-t pt-2 mt-2 flex justify-between font-medium">
        <span>Total Amount</span>
        <span>₹{totalAmount}</span>
      </div>

      {/* Savings */}
      <div className="text-green-700 text-sm font-medium">
        You will save ₹{discount} on this order
      </div>
    </div>
  );
};

export default PriceDetails;
