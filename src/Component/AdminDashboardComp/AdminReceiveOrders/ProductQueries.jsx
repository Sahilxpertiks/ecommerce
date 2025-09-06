import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaEye } from "react-icons/fa";

const productQueries = [
  {
    id: 1,
    userName: "John Doe",
    productName: "iPhone 13",
    status: "not replied",
    email: "john@example.com",
    phone: "+123456789",
    message: "Is it available in blue color?",
  },
  {
    id: 2,
    userName: "Jane Smith",
    productName: "MacBook Air",
    status: "replied",
    email: "jane@example.com",
    phone: "+987654321",
    message: "Does it come with warranty?",
  },
];

const ProductQueries = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);

  const [chatMessages, setChatMessages] = useState({});

  const filtered = productQueries.filter((query) =>
    query.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const current = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleSendMessage = (id, text) => {
    if (!text.trim()) return;
    setChatMessages((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), { sender: "Admin", text }],
    }));
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Product Queries</h2>
        <input
          type="text"
          placeholder="Search by user name"
          className="border border-gray-300 rounded-md px-4 py-1 w-72 focus:outline-none focus:border-[#D10024]"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full text-sm text-left text-gray-700 border">
          <thead className="bg-gray-100 text-gray-600 border-b">
            <tr>
              <th className="p-3 w-12"></th>
              <th className="p-3">User Name</th>
              <th className="p-3">Product Name</th>
              <th className="p-3">Status</th>
              <th className="p-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {current.map((query) => (
              <React.Fragment key={query.id}>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(query.id)}
                      className={`text-white p-1 rounded-full ${
                        expandedId === query.id
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-green-500 hover:bg-green-600"
                      }`}
                    >
                      {expandedId === query.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>
                  <td className="p-3">{query.userName}</td>
                  <td className="p-3">{query.productName}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded text-sm ${
                        query.status === "not replied"
                          ? "bg-yellow-400 text-black"
                          : "bg-green-500 text-white"
                      }`}
                    >
                      {query.status === "not replied"
                        ? "Not Replied"
                        : "Replied"}
                    </span>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(query.id)}
                      className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                    >
                      <FaEye size={14} />
                    </button>
                  </td>
                </tr>

                {expandedId === query.id && (
                  <tr>
                    <td colSpan={5} className="bg-gray-50 p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex gap-12 justify-start items-center">
                          <div>
                            <span className="font-semibold">Email: </span>
                            {query.email}
                          </div>
                          <div>
                            <span className="font-semibold">Phone: </span>
                            {query.phone}
                          </div>
                        </div>

                        <div className="mt-4">
                          <h3 className="font-semibold mb-2">Chat:</h3>
                          <div className="border p-2 h-32 overflow-y-auto bg-white rounded">
                            {/* User's original message */}
                            <div className="mb-1">
                              <span className="font-medium text-red-600">
                                User:{" "}
                              </span>
                              <span>{query.message}</span>
                            </div>

                            {/* Admin replies */}
                            {(chatMessages[query.id] || []).map((msg, i) => (
                              <div key={i} className="mb-1">
                                <span className="font-medium text-blue-600">
                                  {msg.sender}:{" "}
                                </span>
                                <span>{msg.text}</span>
                              </div>
                            ))}
                          </div>

                          <ChatInput
                            onSend={(text) => handleSendMessage(query.id, text)}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="5" className="py-6 text-center text-gray-500">
                  No product queries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={(value) => {
          setItemsPerPage(value);
          setCurrentPage(1);
        }}
        itemsPerPageOptions={[5, 10, 20]}
      />
    </div>
  );
};

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSend(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-2">
      <input
        type="text"
        placeholder="Type your reply..."
        className="flex-1 border px-3 py-1 rounded focus:outline-none focus:border-blue-400"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded"
      >
        Send
      </button>
    </form>
  );
};

export default ProductQueries;
