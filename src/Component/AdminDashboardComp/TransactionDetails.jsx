import React from 'react';
import { FaArrowLeft, FaInfoCircle } from 'react-icons/fa';

const TransactionDetails = ({ back }) => {
  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-xl font-bold">Transaction Details</h4>
        <div className="space-x-2">
          <button
            onClick={back}
            className="hidden sm:inline-flex items-center px-3 py-1 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700"
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>
          <a
            href="/transactions"
            className="sm:hidden inline-flex items-center justify-center w-8 h-8 text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            <FaArrowLeft />
          </a>
        </div>
      </div>

      {/* Basic Info */}
      <div className="py-2 flex justify-between items-center border-b flex-col md:flex-row md:space-x-8 mb-8 space-y-4 md:space-y-0">
        <div>
          <div className="text-sm ">Tranx Date</div>
          <div className="text-sm text-gray-500">24 Jul, 2018 10:11PM</div>
        </div>
        <div>
          <div className="text-sm ">Tranx Status</div>
          <div className="inline-block px-2 py-1 text-xs font-semibold text-white bg-green-500 rounded">
          Success
          </div>
        </div>
        <div>
          <div className="text-sm ">Tranx Approved Note</div>
          <div className="text-sm text-gray-500">
            By <strong>Admin</strong> at 24 Jul, 2018 10:12PM
          </div>
        </div>
      </div>

      {/* Transaction Info */}
      <h6 className="text-lg font-bold mb-4">Transaction Info</h6>
      <ul className="space-y-4 mb-10">
        {[
          ['Transaction Type', 'Purchase'],
          ['Payment Gateway', 'Ethereum - Offline Payment'],
          ['Deposit From', '0xa87d264f935920005810653734156d3342d5c385'],
          ['Tx Hash', 'Tx156d3342d5c87d264f9359200xa058106537340385c87d264f93'],
          ['Deposit To', '0xa058106537340385156d3342d5c87d264f935920'],
          ['Details', 'Tokens Purchase'],
        ].map(([title, value], i) => (
          <li key={i} className="flex flex-col sm:flex-row sm:justify-between">
            <div className=" font-medium text-sm w-48">{title}</div>
            <div className="text-sm text-gray-500">{value}</div>
          </li>
        ))}
      </ul>

      {/* Token Info */}
      <h6 className="text-lg font-bold mb-4">Token Details</h6>
      <ul className="space-y-4">
        <li className="flex flex-col sm:flex-row sm:justify-between">
          <div className=" font-medium text-sm w-48">Stage Name</div>
          <div className="text-sm text-gray-500">ICO Phase 3</div>
        </li>
        <li className="flex flex-col sm:flex-row sm:justify-between">
          <div className="font-medium text-sm w-48">Contribution</div>
          <div className="text-sm space-y-1 text-gray-500">
            <div className="flex items-center gap-1 ">
              <span>1.000 ETH</span>
              <FaInfoCircle className="text-gray-400" title="1 ETH = 100 TWZ" />
            </div>
            <div className="flex items-center gap-1">
              <FaInfoCircle className="text-gray-400" title="1 ETH = 100 TWZ" />
              $2540.65
            </div>
          </div>
        </li>
        <li className="flex flex-col sm:flex-row sm:justify-between">
          <div className=" font-medium text-sm w-48">Tokens Added To</div>
          <div className="text-sm text-gray-500">UD1020001 - infoicox@gmail.com</div>
        </li>
        <li className="flex flex-col sm:flex-row sm:justify-between">
          <div className=" font-medium text-sm w-48">Token (T)</div>
          <div className="text-sm text-gray-500">4,780.00 (4780 * 1)</div>
        </li>
        <li className="flex flex-col sm:flex-row sm:justify-between">
          <div className=" font-medium text-sm w-48">Bonus Tokens (B)</div>
          <div className="text-sm text-gray-500">956.00 (956 * 1)</div>
        </li>
        <li className="flex flex-col sm:flex-row sm:justify-between">
          <div className=" font-medium text-sm w-48">Total Tokens</div>
          <div className="text-sm font-semibold text-gray-500">
            <span>5,736.00</span>
            <div className="text-xs ">(T+B)</div>
          </div>
        </li>
      </ul>
    </>
  );
};

export default TransactionDetails;
