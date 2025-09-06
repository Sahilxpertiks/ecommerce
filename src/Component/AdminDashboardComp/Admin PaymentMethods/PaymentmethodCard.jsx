import React, { useState } from "react";

const PaymentMethodCard = ({
  title,
  logo,
  fields,
  onSubmit,
  defaultEnabled = true,
  defaultSandbox = true,
}) => {
  const [enabled, setEnabled] = useState(defaultEnabled);
  const [sandbox, setSandbox] = useState(defaultSandbox);

  const [formData, setFormData] = useState(
    fields.reduce((acc, field) => {
      acc[field.name] = "";
      return acc;
    }, {})
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { enabled, sandbox, ...formData };
    console.log("Submitting:", payload);
    if (onSubmit) onSubmit(payload);
  };

  return (
    <div className="lg:w-1/2 p-4">
      <div className="bg-white shadow rounded">
        {/* Header */}
        <div className=" flex justify-between items-center p-4 border-b">
          <div className="flex items-center gap-3">
            <img src={logo} alt={title} className="h-8" />
            <h5 className="text-lg font-medium mb-0">{title}</h5>
          </div>

          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-[#D10024] relative">
              <div
                className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition ${
                  enabled ? "translate-x-5" : ""
                }`}
              ></div>
            </div>
          </label>
        </div>

        {/* Body */}
        <div className="p-4">
          <form onSubmit={handleSubmit}>
            {fields.map((field) => (
              <div
                key={field.name}
                className="flex flex-col mb-4 items-start gap-2"
              >
                <div className="w-full text-sm">
                  {field.label}
                </div>
                <div className="w-full md:w-2/3">
                  <input
                    type="text"
                    name={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded px-3 py-1 w-full focus:outline-none focus:ring focus:border-blue-400"
                  />
                </div>
              </div>
            ))}

            <div className="flex flex-wrap mb-4 items-center gap-4">
              <div className="w-full md:w-1/3 font-medium">
                Sandbox Mode
              </div>
              <div className="w-full md:w-2/3">
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sandbox}
                    onChange={(e) => setSandbox(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-[#D10024] relative">
                    <div
                      className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition ${
                        sandbox ? "translate-x-5" : ""
                      }`}
                    ></div>
                  </div>
                </label>
              </div>
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="bg-[#D10024] hover:bg-red-600 text-white text-sm px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodCard;
