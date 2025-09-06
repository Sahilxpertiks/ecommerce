import React, { useState } from 'react';

const SelectedProduct = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      title: `CAYA Fade 29" Satin White 21 `,
      description: "21 Gear, White, Only Front Suspension",
      seller: "CayaBikes",
      image: "https://rukminim2.flixcart.com/image/100/100/xif0q/cycle/q/v/j/fade-29-satin-white-21-speed-microshift-gear-disk-brake-front-original-imagywsgkjjfear9.jpeg?q=90",
      unitoldPrice: 18200,  // base old price per item
      unitPrice: 13974,     // base price per item
      discount: "23% Off",
      deliveryDate: "Sat May 31",
      deliveryCharge: "₹40",
      couponText: "1 coupon applied",
      quantity: 1,
    }
  ]);

  const handleIncrement = (id) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  const handleDecrement = (id) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
    );
  };

  const handleRemove = (id) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  return (
    <div className="space-y-4">
      {products.map((item) => {
        const totalPrice = item.unitPrice * item.quantity;
        const totaloldPrice = item.unitoldPrice * item.quantity;

        return (
          <div key={item.id} className="flex border rounded-lg p-4 gap-4 bg-white shadow">
            <div className="w-28 h-28">
              <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
            </div>
            <div className="flex-1 space-y-2">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-gray-600 text-sm">{item.description}</p>
              <div className="text-sm text-gray-500 flex items-center gap-2">
                <span>Seller: {item.seller}</span>
                <img
                  src="//static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_9e47c1.png"
                  alt="FA Badge"
                  className="w-4 h-4"
                />
              </div>
              <div className="flex items-center gap-2 text-lg">
                <span className="line-through text-gray-500">₹{totaloldPrice.toLocaleString()}</span>
                <span className="font-bold text-green-600">₹{totalPrice.toLocaleString()}</span>
                <span className="text-red-500 text-sm">{item.discount}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-green-700">
                <svg width="14" height="14" fill="green" viewBox="0 0 14 14">
                  <circle cx="7" cy="7" r="7" fill="green" />
                  <text x="7" y="10" fill="white" fontSize="10" textAnchor="middle">i</text>
                </svg>
                {item.couponText}
              </div>
              <div className="text-sm text-gray-700">
                Delivery by {item.deliveryDate} | 
                <span className="ml-1 line-through">{item.deliveryCharge}</span>
                <span className="ml-2 text-green-600">Free</span>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end">
              <div className="flex items-center border rounded overflow-hidden">
                <button
                  className={`px-2 py-1 ${item.quantity === 1 ? "text-gray-400 cursor-not-allowed" : "text-blue-500"}`}
                  onClick={() => handleDecrement(item.id)}
                  disabled={item.quantity === 1}
                >
                  –
                </button>
                <input
                  type="text"
                  value={item.quantity}
                  readOnly
                  className="w-10 text-center border-x"
                />
                <button
                  className="px-2 py-1 text-blue-500"
                  onClick={() => handleIncrement(item.id)}
                >
                  +
                </button>
              </div>
              <button
                className="text-red-500 text-sm mt-2"
                onClick={() => handleRemove(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SelectedProduct;
