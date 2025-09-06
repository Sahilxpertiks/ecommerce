import React from "react";

const SalesOrderDetails = ({back}) => {
  const orderItems = [
    {
      id: 1,
      name: "Kristin Watson",
      quantity: 1,
      price: "$50.47",
      image: "https://themewagon.github.io/electro/img/product01.png",
    },
    
    {
      id: 2,
      name: "Kristin Watson",
      quantity: 1,
      price: "$50.47",
      image: "https://themewagon.github.io/electro/img/product02.png",
    },
  ];
  const totals = {
    subtotal: "$70.13",
    shipping: "$10.00",
    tax: "$5.00",
    total: "$90.58",
  };
  return (
    <>
      <div className={`mb-2 flex justify-between items-center border-b `}>
        <h5 className="font-semibold text-xl  ">Order Details</h5>
        <div className="mb-2 flex gap-4  justify-between items-center">
          <button className="px-3 py-1 bg-gray-300 rounded-lg" onClick={back}>
            Back
          </button>
          <button className="px-3 py-1 bg-[#D10024] text-[#fff] rounded-lg">
            Delete
          </button>
        </div>
      </div>
      <div className="flex gap-[2%] justify-between items-start">
        <div className="w-[69%]">
          <ul className="space-y-4 mb-4 ">
            {orderItems.map((item) => (
              <li key={item.id} className="flex gap-4 border rounded-md p-4">
                <div className="w-16 h-16 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div className="flex justify-between items-center w-full gap-8 flex-wrap md:flex-nowrap">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">
                      Product name
                    </div>
                    <div className="text-sm font-medium text-gray-800">
                      {item.name}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Quantity</div>
                    <div className="text-sm font-medium text-gray-800">
                      {item.quantity}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Price</div>
                    <div className="text-sm font-medium text-gray-800">
                      {item.price}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className=" border p-4 rounded-lg">
            <ul className="flex justify-between mb-6">
              <li className="text-lg font-semibold text-gray-800">
                Cart Totals
              </li>
              <li className="text-lg font-semibold text-gray-800">Price</li>
            </ul>

            <ul className="flex flex-col gap-4">
              <li className="flex justify-between text-sm text-gray-700">
                <span>Subtotal:</span>
                <span className="font-medium">{totals.subtotal}</span>
              </li>
              <li className="border-t"></li>

              <li className="flex justify-between text-sm text-gray-700">
                <span>Shipping:</span>
                <span className="font-medium">{totals.shipping}</span>
              </li>
              <li className="border-t"></li>

              <li className="flex justify-between text-sm text-gray-700">
                <span>Tax (GST):</span>
                <span className="font-medium">{totals.tax}</span>
              </li>
              <li className="border-t"></li>

              <li className="flex justify-between text-base font-semibold text-gray-900">
                <span>Total price:</span>
                <span className="text-indigo-600">{totals.total}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-[29%] flex flex-col gap-4  justify-between items-center">
          {/* Summary Section */}
          <div className="w-full shadow rounded-lg p-6 space-y-3">
            <div className="text-lg font-semibold text-gray-800">Summary</div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Order ID</span>
              <span className="font-medium text-gray-900">#192847</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Date</span>
              <span className="font-medium text-gray-900">20 Nov 2023</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Total</span>
              <span className="font-semibold text-[#D10024]">$948.5</span>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="shadow rounded-lg p-6 space-y-2">
            <div className="text-lg font-semibold text-gray-800">
              Shipping Address
            </div>
            <p className="text-sm text-gray-600">
              3517 W. Gray St. Utica, Pennsylvania 57867
            </p>
          </div>

          {/* Payment Method */}
          <div className="shadow rounded-lg p-6 space-y-2">
            <div className="text-lg font-semibold text-gray-800">
              Payment Method
            </div>
            <p className="text-sm text-gray-600">
              Pay on Delivery (Cash/Card). Cash on delivery (COD) available.
              Card/Net banking acceptance subject to device availability.
            </p>
          </div>

          {/* Delivery Info */}
          {/* <div className=" shadow rounded-lg p-6 space-y-3">
            <div className="text-lg font-semibold text-gray-800">
              Expected Date Of Delivery
            </div>
            <div className="text-indigo-500 font-medium text-sm">
              20 Nov 2023
            </div>

            <a
              href="order-tracking.html"
              className="inline-flex items-center justify-center w-full px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition"
            >
              <i className="icon-truck mr-2" />
              Track order
            </a>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default SalesOrderDetails;
