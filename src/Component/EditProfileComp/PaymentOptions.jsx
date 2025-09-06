import React, { useState } from 'react';

const PaymentOptions = () => {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [netBank, setNetBank] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const isPhoneValid = phoneNumber.trim().length === 10;

  const paymentMethods = [
    { id: 'card', label: 'Credit / Debit Card' },
    { id: 'upi', label: 'UPI' },
    { id: 'cod', label: 'Cash on Delivery' },
    { id: 'netbanking', label: 'Net Banking' },
    { id: 'wallet', label: 'Wallets' },
  ];

  const banks = ['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak'];

  const renderPaymentFields = () => {
    switch (selectedMethod) {
      case 'upi':
        return (
          <div className="mt-3">
            <label className="block mb-1">Enter UPI ID:</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="example@upi"
              className="w-full p-2 border rounded"
            />
          </div>
        );
      case 'card':
        return (
          <div className="mt-3 space-y-2">
            <label className="block">Card Number:</label>
            <input
              type="text"
              value={cardDetails.number}
              onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
              placeholder="XXXX XXXX XXXX XXXX"
              className="w-full p-2 border rounded"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                placeholder="MM/YY"
                className="w-1/2 p-2 border rounded"
              />
              <input
                type="password"
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                placeholder="CVV"
                className="w-1/2 p-2 border rounded"
              />
            </div>
          </div>
        );
      case 'netbanking':
        return (
          <div className="mt-3">
            <label className="block mb-1">Select Bank:</label>
            <select
              value={netBank}
              onChange={(e) => setNetBank(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="">-- Choose a bank --</option>
              {banks.map((bank) => (
                <option key={bank} value={bank}>
                  {bank}
                </option>
              ))}
            </select>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow space-y-4">
      <h2 className="text-lg font-semibold">Choose Payment Method</h2>

      <div className="space-y-2">
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            className={`p-4 border rounded transition-all ${
              selectedMethod === method.id ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
          >
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                checked={selectedMethod === method.id}
                onChange={() => setSelectedMethod(method.id)}
                className="mr-2"
              />
              {method.label}
            </label>

            {selectedMethod === method.id && renderPaymentFields()}
          </div>
        ))}
      </div>

      {selectedMethod && (
        <div className="mt-4 space-y-4">
          <div>
            <label className="block mb-1">Mobile Number:</label>
            <input
              type="text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/, ''))}
              maxLength={10}
              placeholder="e.g. 9876543210"
              className="w-full p-2 border rounded"
            />
            {!isPhoneValid && phoneNumber.length > 0 && (
              <p className="text-red-500 text-sm">Enter valid 10-digit number</p>
            )}
          </div>

          <button
            disabled={!isPhoneValid}
            onClick={() => alert(`Proceeding with ${selectedMethod} payment`)}
            className={`w-full px-4 py-2 rounded text-white ${
              isPhoneValid ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            Proceed to Pay
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentOptions;
