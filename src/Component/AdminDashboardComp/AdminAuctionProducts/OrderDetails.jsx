import React, { useState } from "react";
import { FaMinus, FaPlus, FaPrint } from "react-icons/fa";

const OrderDetails = ({ back, order  }) => {
    console.log(order, "order")
  const [expandedRow, setExpandedRow] = useState(null);

  const toggleRow = (item) => {
    setExpandedRow(expandedRow === item ? null : item);
  };
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-2 mb-4">
        <h1 className="text-lg font-semibold">Order Details</h1>
        <button
          onClick={back}
          className="bg-[#D10024] text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Back
        </button>
      </div>

      {/* Top section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:gap-6">
        {/* Customer & QR */}
        <div>
          <img
            src="https://placehold.co/100x100?text=QRCode"
            alt="QRCode"
            className="mb-4"
          />
          <address className="text-sm leading-6">
            <strong className="text-blue-600">{order.customer}</strong>
            <br />
           {order.email}
            <br />
            {order.phone}
            <br />
            {order.address}
          </address>
        </div>

        {/* Order details table */}
        <div>
          <table className="text-sm w-full">
            <tbody>
              <tr>
                <td className="font-medium py-1">Order #</td>
                <td className="text-right text-blue-600">{order.orderCode}</td>
              </tr>
              <tr>
                <td className="font-medium py-1">Order Status</td>
                <td className="text-right">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    {order.deliveryStatus}
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-medium py-1">Order Date</td>
                <td className="text-right">20-04-2022 07:07 AM</td>
              </tr>
              <tr>
                <td className="font-medium py-1">Total Amount</td>
                <td className="text-right">{order.amount}</td>
              </tr>
              <tr>
                <td className="font-medium py-1">Payment Method</td>
                <td className="text-right">{order.paymentMethod}</td>
              </tr>
              <tr>
                <td className="font-medium py-1">Additional Info</td>
                <td className="text-right">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Products Table */}
      <hr className="my-6" />

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Photo</th>
              <th className="p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2].map((item) => (
              <React.Fragment key={item}>
                <tr className="border-t">
                  <td className="p-2 flex items-center gap-2">
                    <button
                      onClick={() => toggleRow(item)}
                      className={`text-white p-1 rounded-full ${
                        expandedRow === item
                          ? "bg-[#D10024] hover:bg-[#b8001f]"
                          : "bg-[#EC6C81] hover:bg-[#e04564]"
                      }`}
                    >
                      {expandedRow === item ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                    <img
                      src={`https://placehold.co/50x50?text=Item+${item}`}
                      alt={`Item ${item}`}
                      className="w-12 h-12 object-cover"
                    />
                  </td>

                  <td className="p-2">
                    <strong>
                      <a
                        href="#"
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-700 hover:text-blue-600"
                      >
                        Product Description {item}
                      </a>
                    </strong>
                    <br />
                    <small>SKU: -</small>
                  </td>
                </tr>

                {/* Dropdown row */}
                {expandedRow === item && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={3} className="p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex gap-6 justify-start items-start p-2 border-b">
                          <span className="font-semibold w-40">
                            Delivery Type :
                          </span>
                          {/* {boy.AddedBy} */}
                          33333
                        </div>

                        <div className="flex gap-6 justify-start items-start p-2 border-b">
                          <span className="font-semibold w-40">Qty :</span>
                          {/* {boy.AddedBy} */}
                          33333
                        </div>
                        <div className="flex gap-6 justify-start items-start p-2 border-b">
                          <span className="font-semibold w-40">Price :</span>
                          {/* {boy.AddedBy} */}
                          33333
                        </div>
                        <div className="flex gap-6 justify-start items-start p-2 border-b">
                          <span className="font-semibold w-40">Total :</span>
                          {/* {boy.AddedBy} */}
                          33333
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex flex-col md:items-end mt-6">
        <table className="text-sm mb-4">
          <tbody>
            <tr>
              <td className="font-medium text-gray-600 py-1">Sub Total :</td>
              <td className="text-right">{order.amount}</td>
            </tr>
            <tr>
              <td className="font-medium text-gray-600 py-1">Tax :</td>
              <td className="text-right">$0.000</td>
            </tr>
            <tr>
              <td className="font-medium text-gray-600 py-1">Shipping :</td>
              <td className="text-right">$0.000</td>
            </tr>
            <tr>
              <td className="font-medium text-gray-600 py-1">Coupon :</td>
              <td className="text-right">$0.000</td>
            </tr>
            <tr>
              <td className="font-medium text-gray-600 py-1">Total :</td>
              <td className="text-lg font-semibold text-gray-700">{order.amount}</td>
            </tr>
          </tbody>
        </table>

        <button className="bg-[#D10024] hover:bg-red-600 text-white px-3 py-2 rounded flex items-center gap-2">
          <FaPrint />
          Print
        </button>
      </div>
    </div>
  );
};

export default OrderDetails;
